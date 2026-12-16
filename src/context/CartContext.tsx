import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS, Product } from '../data/products';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  addItem: (productId: string, quantity?: number) => void;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getProduct: (productId: string) => Product | undefined;
}

const STORAGE_KEY = 'az_pigeon_cart_v1';

const DEFAULT_CART: CartItem[] = [
  { productId: 'tricho-plus', quantity: 1 },
  { productId: 'probac-1000', quantity: 1 },
];

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item): item is CartItem =>
              typeof item?.productId === 'string' &&
              typeof item?.quantity === 'number' &&
              item.quantity > 0 &&
              PRODUCTS.some((p) => p.id === item.productId)
          );
        }
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CART;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const addItem = (productId: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !product.available) return;

    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const incrementItem = (productId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrementItem = (productId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const getProduct = (productId: string) =>
    PRODUCTS.find((p) => p.id === productId);

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        addItem,
        incrementItem,
        decrementItem,
        removeItem,
        clearCart,
        getProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
