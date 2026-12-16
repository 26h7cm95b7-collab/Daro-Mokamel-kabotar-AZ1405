import { useEffect, useMemo, useState } from 'react';
import {
  CategoryId,
  PRODUCTS,
  formatPersianNumber,
} from '../data/products';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCategory?: string;
  initialQuery?: string;
  onNavigate: (path: string) => void;
}

type SortOption = 'newest' | 'popular' | 'name';

export function ShopPage({
  initialCategory = 'all',
  initialQuery = '',
  onNavigate,
}: ShopPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'all');
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialQuery || '');
  }, [initialQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        (product.shopName && product.shopName.toLowerCase().includes(q)) ||
        product.brand.toLowerCase().includes(q) ||
        product.searchKeywords.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'all' ||
        product.category === (selectedCategory as CategoryId);

      const matchesAvailable = !onlyAvailable || product.available;

      return matchesSearch && matchesCategory && matchesAvailable;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') {
        return b.popularity - a.popularity;
      }
      if (sortBy === 'name') {
        return (a.shopName || a.name).localeCompare(b.shopName || b.name, 'fa');
      }
      return a.shopOrder - b.shopOrder;
    });
  }, [searchQuery, selectedCategory, sortBy, onlyAvailable]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setOnlyAvailable(false);
    setSortBy('newest');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container text-on-surface font-body">
      <Header
        activeRoute="shop"
        onNavigate={onNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-page-margin">
          {/* Page Title & Breadcrumb */}
          <div className="mb-gutter-lg">
            <nav
              aria-label="مسیر صفحه"
              className="flex items-center gap-gutter-xs text-label-sm text-on-surface-muted mb-gutter-xs"
            >
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-primary cursor-pointer"
              >
                خانه
              </button>
              <span>/</span>
              <span className="text-primary">فروشگاه محصولات</span>
            </nav>
            <h1 className="font-headline text-headline-lg text-primary">
              فروشگاه دارو و مکمل کبوتر
            </h1>
          </div>

          {/* Filter & Search Bar */}
          <section className="bg-surface rounded-lg border border-outline-subtle shadow-sm p-gutter-lg mb-gutter-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end">
              <div className="md:col-span-4">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-primary">
                    جستجو در محصولات
                  </span>
                  <input
                    id="shop-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="نام محصول یا برند (مثلاً Tricho, Belgica)..."
                    className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>
              <div className="md:col-span-3">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-primary">دسته‌بندی</span>
                  <select
                    id="shop-category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="all">همه دسته‌بندی‌ها</option>
                    <option value="medicine">داروهای کبوتر</option>
                    <option value="supplement">مکمل‌های غذایی</option>
                    <option value="vitamin">ویتامین‌ها</option>
                    <option value="booster">محصولات تقویتی</option>
                    <option value="hygiene">محصولات بهداشتی و مراقبتی</option>
                    <option value="equipment">تجهیزات و لوازم کبوتر</option>
                  </select>
                </label>
              </div>
              <div className="md:col-span-3">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-primary">مرتب‌سازی</span>
                  <select
                    id="shop-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="newest">جدیدترین محصولات</option>
                    <option value="popular">محبوب‌ترین محصولات</option>
                    <option value="name">مرتب‌سازی بر اساس نام</option>
                  </select>
                </label>
              </div>
              <div className="md:col-span-2 flex items-center gap-gutter-sm pb-gutter-xs">
                <input
                  id="only-available"
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="rounded border-outline text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                />
                <label
                  htmlFor="only-available"
                  className="font-label text-label-lg text-on-surface cursor-pointer select-none"
                >
                  فقط موجود
                </label>
              </div>
            </div>
          </section>

          {/* Results Count */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-md">
            <p className="font-body text-body-md text-on-surface-muted tabular-nums">
              نمایش {formatPersianNumber(filteredProducts.length)} محصول
            </p>
            <span className="font-label text-label-sm text-on-surface-muted">
              استعلام قیمت مستقیم از طریق تلگرام پشتیبانی
            </span>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="shop"
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ) : (
            <div className="bg-surface rounded-lg border border-outline-subtle p-section text-center flex flex-col items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface-muted p-gutter-lg">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  search_off
                </span>
              </span>
              <h2 className="font-headline text-headline-md text-primary">
                محصولی با این مشخصات یافت نشد
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-md">
                عبارت جستجو یا فیلترهای انتخاب‌شده را تغییر دهید، یا برای استعلام موجودی جدید با پشتیبانی تلگرام تماس بگیرید.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded bg-accent text-on-accent px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-warning-container cursor-pointer"
              >
                نمایش همه محصولات
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer variant="full" onNavigate={onNavigate} />
    </div>
  );
}
