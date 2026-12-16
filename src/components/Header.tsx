import React, { useState } from 'react';
import {
  BRAND_LOGO_URL,
  TELEGRAM_SUPPORT_URL,
  formatPersianNumber,
} from '../data/products';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

export type ActiveRoute = 'home' | 'shop' | 'product' | 'cart' | 'about';

interface HeaderProps {
  activeRoute: ActiveRoute;
  activeAboutSection?: 'about' | 'contact';
  onNavigate: (path: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  showSearch?: boolean;
  noticeVariant?: 'default' | 'cart' | 'none';
  onInquiryClick?: () => void;
}

export function Header({
  activeRoute,
  activeAboutSection = 'about',
  onNavigate,
  searchQuery = '',
  onSearchChange,
  showSearch = true,
  noticeVariant = 'default',
  onInquiryClick,
}: HeaderProps) {
  const { totalQuantity } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const currentSearch = onSearchChange ? searchQuery : localSearch;

  const handleSearchInput = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setLocalSearch(value);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = currentSearch.trim();
    if (activeRoute === 'shop' && onSearchChange) {
      onSearchChange(trimmed);
    } else {
      onNavigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
    }
    setMobileMenuOpen(false);
  };

  const go = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const navLinkClass = (isActive: boolean) =>
    isActive
      ? 'font-label text-label-lg text-primary border-b-2 border-accent pb-gutter-xs whitespace-nowrap shrink-0'
      : 'font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0';

  return (
    <>
      {noticeVariant === 'default' && (
        <div className="bg-primary text-on-primary py-gutter-xs px-page-margin">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
            <p className="font-label text-label-sm">
              عرضه داروهای مجاز دامپزشکی ویژه خریداران مجاز — استعلام قیمت مستقیم از طریق پشتیبانی تلگرام AZ
            </p>
            {onInquiryClick ? (
              <button
                type="button"
                onClick={onInquiryClick}
                className="inline-flex items-center gap-gutter-xs text-accent hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  support_agent
                </span>
                <span className="font-label text-label-sm">پشتیبانی و استعلام قیمت</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => go('/about#contact')}
                className="inline-flex items-center gap-gutter-xs text-accent hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  support_agent
                </span>
                <span className="font-label text-label-sm">پشتیبانی و استعلام قیمت</span>
              </button>
            )}
          </div>
        </div>
      )}

      {noticeVariant === 'cart' && (
        <div className="bg-primary text-on-primary py-gutter-xs px-page-margin">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
            <p className="font-label text-label-sm">
              ثبت سبد خرید جهت استعلام قیمت و تایید نهایی — محاسبه مبالغ تا زمان درج قیمت توسط مدیر غیرفعال است
            </p>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-label text-label-sm whitespace-nowrap shrink-0"
            >
              تلگرام پشتیبانی AZ
            </a>
          </div>
        </div>
      )}

      <header className="bg-surface border-b border-outline-subtle sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          {/* Brand Logo (Right in RTL) */}
          <button
            type="button"
            onClick={() => go('/')}
            className="flex items-center gap-gutter-sm shrink-0 text-right cursor-pointer"
          >
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="لوگوی AZ | دارو و مکمل کبوتر"
              className="h-12 w-12 object-contain rounded"
              fallbackIcon="pets"
            />
            <div className="flex flex-col">
              <span className="font-title text-title-md text-primary whitespace-nowrap">
                AZ | دارو و مکمل کبوتر
              </span>
              <span className="font-label text-label-sm text-on-surface-muted whitespace-nowrap">
                مرجع تخصصی سلامت کبوتر
              </span>
            </div>
          </button>

          {/* Main Navigation */}
          <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => go('/')}
              aria-current={activeRoute === 'home' ? 'page' : undefined}
              className={`${navLinkClass(activeRoute === 'home')} cursor-pointer`}
            >
              خانه
            </button>
            <button
              type="button"
              onClick={() => go('/shop')}
              aria-current={activeRoute === 'shop' || activeRoute === 'product' ? 'page' : undefined}
              className={`${navLinkClass(activeRoute === 'shop' || activeRoute === 'product')} cursor-pointer`}
            >
              فروشگاه
            </button>
            <button
              type="button"
              onClick={() => go('/#categories')}
              className={`${navLinkClass(false)} cursor-pointer`}
            >
              دسته‌بندی محصولات
            </button>
            <button
              type="button"
              onClick={() => go('/about#about')}
              className={`${navLinkClass(activeRoute === 'about' && activeAboutSection === 'about')} cursor-pointer`}
            >
              درباره ما
            </button>
            <button
              type="button"
              onClick={() => go('/about#contact')}
              className={`${navLinkClass(activeRoute === 'about' && activeAboutSection === 'contact')} cursor-pointer`}
            >
              تماس با ما
            </button>
          </nav>

          {/* Search + Actions */}
          <div className="flex items-center gap-gutter-sm flex-1 lg:flex-initial justify-end">
            {showSearch && (
              <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-64">
                <span
                  className="material-symbols-outlined text-title-md text-on-surface-muted absolute right-gutter-sm pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={currentSearch}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="جستجوی دارو، مکمل یا برند..."
                  aria-label="جستجوی محصول"
                  className="w-full rounded-full border border-outline-subtle bg-surface-container pr-9 pl-gutter-md py-gutter-xs text-body-md text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </form>
            )}

            <button
              type="button"
              onClick={() => go('/cart')}
              aria-label="سبد خرید"
              className={`relative inline-flex items-center justify-center rounded-full p-gutter-sm transition-colors duration-state-change cursor-pointer ${
                activeRoute === 'cart'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_cart
              </span>
              <span
                id="header-cart-count"
                className="absolute -top-1 -left-1 inline-flex items-center justify-center min-w-5 h-5 rounded-full bg-accent text-on-accent px-gutter-xs font-label text-label-sm tabular-nums"
              >
                {formatPersianNumber(totalQuantity)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('/about#contact')}
              aria-label="حساب کاربری و پشتیبانی"
              className="inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface p-gutter-sm hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface p-gutter-sm hover:bg-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-subtle bg-surface px-page-margin py-gutter-md">
            {showSearch && (
              <form onSubmit={handleSearchSubmit} className="mb-gutter-md relative flex items-center">
                <span
                  className="material-symbols-outlined text-title-md text-on-surface-muted absolute right-gutter-sm pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={currentSearch}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="جستجوی دارو، مکمل یا برند..."
                  aria-label="جستجوی محصول"
                  className="w-full rounded-full border border-outline-subtle bg-surface-container pr-9 pl-gutter-md py-gutter-xs text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </form>
            )}
            <nav className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => go('/')}
                className={`text-right font-label text-label-lg py-gutter-xs cursor-pointer ${
                  activeRoute === 'home' ? 'text-primary' : 'text-on-surface-muted'
                }`}
              >
                خانه
              </button>
              <button
                type="button"
                onClick={() => go('/shop')}
                className={`text-right font-label text-label-lg py-gutter-xs cursor-pointer ${
                  activeRoute === 'shop' || activeRoute === 'product'
                    ? 'text-primary'
                    : 'text-on-surface-muted'
                }`}
              >
                فروشگاه
              </button>
              <button
                type="button"
                onClick={() => go('/#categories')}
                className="text-right font-label text-label-lg text-on-surface-muted py-gutter-xs cursor-pointer"
              >
                دسته‌بندی محصولات
              </button>
              <button
                type="button"
                onClick={() => go('/about#about')}
                className={`text-right font-label text-label-lg py-gutter-xs cursor-pointer ${
                  activeRoute === 'about' && activeAboutSection === 'about'
                    ? 'text-primary'
                    : 'text-on-surface-muted'
                }`}
              >
                درباره ما
              </button>
              <button
                type="button"
                onClick={() => go('/about#contact')}
                className={`text-right font-label text-label-lg py-gutter-xs cursor-pointer ${
                  activeRoute === 'about' && activeAboutSection === 'contact'
                    ? 'text-primary'
                    : 'text-on-surface-muted'
                }`}
              >
                تماس با ما
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
