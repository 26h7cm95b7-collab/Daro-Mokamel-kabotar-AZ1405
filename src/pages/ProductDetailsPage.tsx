import { useEffect, useState } from 'react';
import {
  PRODUCTS,
  formatPersianNumber,
  getTelegramProductUrl,
} from '../data/products';
import { useCart } from '../context/CartContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SafeImage } from '../components/SafeImage';

interface ProductDetailsPageProps {
  productId?: string;
  onNavigate: (path: string) => void;
}

type TabKey = 'desc' | 'ing' | 'mfg';

export function ProductDetailsPage({
  productId,
  onNavigate,
}: ProductDetailsPageProps) {
  const { addItem } = useCart();
  const product =
    PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<TabKey>('desc');
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    setQty(1);
    setActiveTab('desc');
    setAddedMessage(false);
  }, [product.id]);

  const handleAddToCart = () => {
    if (!product.available) return;
    addItem(product.id, qty);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 2000);
  };

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container text-on-surface font-body">
      <Header
        activeRoute="product"
        onNavigate={onNavigate}
        onInquiryClick={scrollToInquiry}
      />

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-page-margin">
          {/* Breadcrumb */}
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-gutter-xs text-label-sm text-on-surface-muted mb-gutter-lg"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-primary cursor-pointer"
            >
              خانه
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate('/shop')}
              className="hover:text-primary cursor-pointer"
            >
              فروشگاه
            </button>
            <span>/</span>
            <span className="text-primary">{product.name}</span>
          </nav>

          {/* Product Main Card */}
          <section className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg lg:p-gutter-xl mb-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Large Product Image */}
              <div className="lg:col-span-5 bg-surface-container rounded-lg p-gutter-lg flex items-center justify-center aspect-square">
                <SafeImage
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-contain rounded"
                />
              </div>

              {/* Product Info (NO PRICES) */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {product.available ? (
                    <span className="inline-flex items-center rounded-full bg-success-container text-on-success-container px-gutter-md py-gutter-xs font-label text-label-sm">
                      موجود در انبار
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-error-container text-on-error-container px-gutter-md py-gutter-xs font-label text-label-sm">
                      ناموجود در انبار
                    </span>
                  )}
                  <span className="inline-flex items-center rounded-full bg-warning-container text-on-warning-container px-gutter-md py-gutter-xs font-label text-label-sm">
                    عرضه ویژه خریداران مجاز قانونی
                  </span>
                </div>

                <h1 className="font-headline text-headline-lg text-primary">
                  {product.detailTitle}
                </h1>

                <p className="font-body text-body-lg text-on-surface-muted">
                  {product.shortDescription}
                </p>

                {/* Verified Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md bg-surface-container rounded-lg p-gutter-md border border-outline-subtle">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      برند
                    </span>
                    <span className="font-title text-title-md text-primary">
                      {product.brand}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      اندازه بسته‌بندی
                    </span>
                    <span className="font-title text-title-md text-primary">
                      {product.packageSize}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      شرکت تولیدکننده
                    </span>
                    <span className="font-title text-title-md text-primary">
                      {product.manufacturer}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      شماره ثبت / مجوز (قابل ویرایش)
                    </span>
                    <span className="font-mono text-mono-sm text-primary">
                      {product.registrationCode}
                    </span>
                  </div>
                </div>

                {/* Quantity & Actions (Price replaced with استعلام قیمت) */}
                <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-subtle">
                  <div className="flex flex-wrap items-center gap-gutter-md">
                    <span className="font-label text-label-lg text-primary">تعداد:</span>
                    <div className="inline-flex items-center rounded border border-outline-subtle bg-surface-container">
                      <button
                        type="button"
                        aria-label="کاهش تعداد"
                        onClick={() => setQty((q) => (q > 1 ? q - 1 : 1))}
                        className="px-gutter-md py-gutter-xs font-title text-title-md text-primary hover:bg-surface-container-high cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-gutter-md py-gutter-xs font-label text-label-lg text-primary tabular-nums">
                        {formatPersianNumber(qty)}
                      </span>
                      <button
                        type="button"
                        aria-label="افزایش تعداد"
                        onClick={() => setQty((q) => q + 1)}
                        className="px-gutter-md py-gutter-xs font-title text-title-md text-primary hover:bg-surface-container-high cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <button
                      type="button"
                      onClick={scrollToInquiry}
                      className="inline-flex items-center justify-center gap-gutter-sm rounded bg-accent text-on-accent px-gutter-lg py-gutter-md shadow-sm transition-colors duration-state-change hover:bg-warning-container cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        chat
                      </span>
                      <span className="font-label text-label-lg">استعلام قیمت</span>
                    </button>
                    <button
                      type="button"
                      disabled={!product.available}
                      onClick={handleAddToCart}
                      className={`inline-flex items-center justify-center gap-gutter-sm rounded px-gutter-lg py-gutter-md shadow-sm transition-opacity duration-state-change ${
                        product.available
                          ? 'bg-primary text-on-primary hover:opacity-90 cursor-pointer'
                          : 'bg-primary text-on-primary opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        add_shopping_cart
                      </span>
                      <span className="font-label text-label-lg">
                        {!product.available
                          ? 'ناموجود در انبار'
                          : addedMessage
                            ? 'به سبد خرید اضافه شد'
                            : 'افزودن به سبد خرید'}
                      </span>
                    </button>
                  </div>

                  {addedMessage && (
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-lg bg-success-container text-on-success-container px-gutter-md py-gutter-sm font-body text-body-md">
                      <span>محصول با موفقیت به سبد خرید اضافه شد.</span>
                      <button
                        type="button"
                        onClick={() => onNavigate('/cart')}
                        className="font-label text-label-lg underline cursor-pointer"
                      >
                        مشاهده سبد خرید و ثبت درخواست
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Tabs: Manufacturer Info, Ingredients, Compliance */}
          <section className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg lg:p-gutter-xl mb-gutter-xl">
            <div>
              <div
                role="tablist"
                aria-label="جزئیات فنی محصول"
                className="flex flex-wrap gap-gutter-sm border-b border-outline-subtle pb-gutter-sm mb-gutter-md"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-desc"
                  aria-selected={activeTab === 'desc'}
                  aria-controls="panel-desc"
                  onClick={() => setActiveTab('desc')}
                  className={`rounded px-gutter-md py-gutter-sm font-label text-label-lg cursor-pointer transition-colors duration-state-change ${
                    activeTab === 'desc'
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface-container text-on-surface-muted hover:bg-surface-container-high'
                  }`}
                >
                  توضیحات تاییدشده
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-ing"
                  aria-selected={activeTab === 'ing'}
                  aria-controls="panel-ing"
                  onClick={() => setActiveTab('ing')}
                  className={`rounded px-gutter-md py-gutter-sm font-label text-label-lg cursor-pointer transition-colors duration-state-change ${
                    activeTab === 'ing'
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface-container text-on-surface-muted hover:bg-surface-container-high'
                  }`}
                >
                  ترکیبات و مجوز
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-mfg"
                  aria-selected={activeTab === 'mfg'}
                  aria-controls="panel-mfg"
                  onClick={() => setActiveTab('mfg')}
                  className={`rounded px-gutter-md py-gutter-sm font-label text-label-lg cursor-pointer transition-colors duration-state-change ${
                    activeTab === 'mfg'
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface-container text-on-surface-muted hover:bg-surface-container-high'
                  }`}
                >
                  اطلاعات سازنده و ضوابط
                </button>
              </div>

              {activeTab === 'desc' && (
                <div
                  role="tabpanel"
                  id="panel-desc"
                  aria-labelledby="tab-desc"
                  className="bg-surface-container rounded-md p-gutter-lg"
                >
                  <p className="font-body text-body-md text-on-surface leading-relaxed">
                    {product.verifiedDescription}
                  </p>
                </div>
              )}

              {activeTab === 'ing' && (
                <div
                  role="tabpanel"
                  id="panel-ing"
                  aria-labelledby="tab-ing"
                  className="bg-surface-container rounded-md p-gutter-lg"
                >
                  <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface">
                    {product.ingredientsAndLicense.map((line, index) => (
                      <li key={index}>• {line}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'mfg' && (
                <div
                  role="tabpanel"
                  id="panel-mfg"
                  aria-labelledby="tab-mfg"
                  className="bg-surface-container rounded-md p-gutter-lg"
                >
                  <p className="font-body text-body-md text-on-surface leading-relaxed">
                    {product.manufacturerCompliance}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Price Inquiry Section */}
          <section
            id="inquiry-section"
            className="bg-accent text-on-accent rounded-xl p-gutter-lg lg:p-gutter-xl flex flex-col lg:flex-row items-center justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-accent">
                استعلام قیمت این محصول
              </h2>
              <p className="font-body text-body-md text-on-accent">
                قیمت روز محصولات پس از بررسی موجودی انبار از طریق پشتیبانی تلگرام AZ | دارو و مکمل کبوتر اعلام می‌شود.
              </p>
            </div>
            <a
              href={getTelegramProductUrl(product.detailTitle)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-sm hover:opacity-90 shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                send
              </span>
              <span className="font-label text-label-lg">
                ارسال پیام استعلام قیمت در تلگرام
              </span>
            </a>
          </section>
        </div>
      </main>

      <Footer variant="full" onNavigate={onNavigate} />
    </div>
  );
}
