import { useCallback, useEffect, useState } from 'react';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CartCheckoutPage } from './pages/CartCheckoutPage';
import { AboutSupportPage } from './pages/AboutSupportPage';

interface RouteState {
  pathname: string;
  search: string;
  hash: string;
}

function getLocationState(): RouteState {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

function RouterView() {
  const [route, setRoute] = useState<RouteState>(getLocationState);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getLocationState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const url = new URL(target, window.location.origin);
    const nextPath = url.pathname || '/';
    const nextSearch = url.search || '';
    const nextHash = url.hash || '';

    const fullNext = `${nextPath}${nextSearch}${nextHash}`;
    const fullCurrent = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (fullNext !== fullCurrent) {
      window.history.pushState({}, '', fullNext);
    }

    setRoute({
      pathname: nextPath,
      search: nextSearch,
      hash: nextHash,
    });

    if (nextHash) {
      const id = nextHash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Scroll to hash on initial load if present
  useEffect(() => {
    if (route.hash) {
      const id = route.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, [route.pathname, route.hash]);

  const path = route.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(route.search);

  useEffect(() => {
    if (path === '/shop') {
      document.title = 'فروشگاه محصولات — AZ | دارو و مکمل کبوتر';
    } else if (path.startsWith('/product')) {
      document.title = 'جزئیات محصول — AZ | دارو و مکمل کبوتر';
    } else if (path === '/cart') {
      document.title = 'سبد خرید و ثبت درخواست — AZ | دارو و مکمل کبوتر';
    } else if (path === '/about') {
      document.title = 'درباره ما، تماس و قوانین — AZ | دارو و مکمل کبوتر';
    } else {
      document.title = 'صفحه اصلی — AZ | دارو و مکمل کبوتر';
    }
  }, [path]);

  if (path === '/shop') {
    return (
      <ShopPage
        initialCategory={params.get('cat') || 'all'}
        initialQuery={params.get('q') || ''}
        onNavigate={navigate}
      />
    );
  }

  if (path === '/product' || path.startsWith('/product/')) {
    const productId = path.startsWith('/product/')
      ? path.replace('/product/', '')
      : undefined;
    return <ProductDetailsPage productId={productId} onNavigate={navigate} />;
  }

  if (path === '/cart') {
    return <CartCheckoutPage onNavigate={navigate} />;
  }

  if (path === '/about') {
    const activeSection = route.hash === '#contact' ? 'contact' : 'about';
    return (
      <AboutSupportPage activeSection={activeSection} onNavigate={navigate} />
    );
  }

  return <HomePage onNavigate={navigate} />;
}

export default function App() {
  return (
    <CartProvider>
      <RouterView />
    </CartProvider>
  );
}
