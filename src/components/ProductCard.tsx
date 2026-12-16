import { useState } from 'react';
import { Product, getTelegramProductUrl } from '../data/products';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  variant?: 'home' | 'shop';
  onNavigate: (path: string) => void;
  onInquiryClick?: () => void;
}

export function ProductCard({
  product,
  variant = 'home',
  onNavigate,
  onInquiryClick,
}: ProductCardProps) {
  const { addItem } = useCart();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const displayName =
    variant === 'shop' && product.shopName ? product.shopName : product.name;

  const handleAddToCart = () => {
    if (!product.available) return;
    addItem(product.id, 1);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
    }, 1200);
  };

  return (
    <article className="h-full bg-surface rounded-lg border border-outline-subtle shadow-sm overflow-hidden flex flex-col justify-between transition-shadow duration-state-change hover:shadow-md">
      <button
        type="button"
        onClick={() => onNavigate(`/product/${product.id}`)}
        className="bg-surface-container p-gutter-md flex items-center justify-center aspect-square relative w-full cursor-pointer"
        aria-label={`مشاهده جزئیات ${displayName}`}
      >
        <SafeImage
          src={product.image}
          alt={product.alt}
          className="w-full h-full object-contain rounded"
        />
        {product.available ? (
          <span className="absolute top-gutter-sm right-gutter-sm inline-flex items-center rounded-full bg-success-container text-on-success-container px-gutter-sm py-gutter-xs font-label text-label-sm">
            موجود
          </span>
        ) : (
          <span className="absolute top-gutter-sm right-gutter-sm inline-flex items-center rounded-full bg-error-container text-on-error-container px-gutter-sm py-gutter-xs font-label text-label-sm">
            ناموجود
          </span>
        )}
      </button>

      <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between">
        <header className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-on-surface-muted">
            {product.brand}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(`/product/${product.id}`)}
            className="text-right font-title text-title-md text-primary hover:underline cursor-pointer"
          >
            {displayName}
          </button>
        </header>

        <footer className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-subtle">
          {variant === 'home' && onInquiryClick ? (
            <button
              type="button"
              onClick={onInquiryClick}
              className="w-full inline-flex items-center justify-center gap-gutter-xs rounded bg-accent text-on-accent px-gutter-md py-gutter-sm transition-colors duration-state-change hover:bg-warning-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span className="font-label text-label-lg">استعلام قیمت</span>
            </button>
          ) : (
            <a
              href={getTelegramProductUrl(displayName)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-xs rounded bg-accent text-on-accent px-gutter-md py-gutter-sm transition-colors duration-state-change hover:bg-warning-container"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span className="font-label text-label-lg">استعلام قیمت</span>
            </a>
          )}

          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              disabled={!product.available}
              onClick={handleAddToCart}
              className={`inline-flex items-center justify-center rounded px-gutter-sm py-gutter-sm transition-opacity duration-state-change ${
                product.available
                  ? 'bg-primary text-on-primary hover:opacity-90 cursor-pointer'
                  : 'bg-primary text-on-primary opacity-50 cursor-not-allowed'
              }`}
            >
              <span className="font-label text-label-sm whitespace-nowrap">
                {!product.available
                  ? 'ناموجود'
                  : addedFeedback
                    ? 'اضافه شد'
                    : 'افزودن به سبد خرید'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(`/product/${product.id}`)}
              className="inline-flex items-center justify-center rounded border border-outline-subtle bg-surface text-on-surface px-gutter-sm py-gutter-sm transition-colors duration-state-change hover:bg-surface-container cursor-pointer"
            >
              <span className="font-label text-label-sm whitespace-nowrap">
                جزئیات محصول
              </span>
            </button>
          </div>
        </footer>
      </div>
    </article>
  );
}
