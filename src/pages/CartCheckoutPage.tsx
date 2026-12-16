import React, { useState } from 'react';
import {
  TELEGRAM_SUPPORT_URL,
  formatPersianNumber,
  getTelegramProductUrl,
} from '../data/products';
import { useCart } from '../context/CartContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SafeImage } from '../components/SafeImage';

interface CartCheckoutPageProps {
  onNavigate: (path: string) => void;
}

export function CartCheckoutPage({ onNavigate }: CartCheckoutPageProps) {
  const {
    items,
    totalQuantity,
    incrementItem,
    decrementItem,
    removeItem,
    getProduct,
  } = useCart();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) return;
    const code = `AZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container text-on-surface font-body">
      <Header
        activeRoute="cart"
        onNavigate={onNavigate}
        showSearch={false}
        noticeVariant="cart"
      />

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="mb-gutter-lg">
            <h1 className="font-headline text-headline-lg text-primary mb-gutter-xs">
              سبد خرید و ثبت درخواست استعلام
            </h1>
            <p className="font-body text-body-md text-on-surface-muted">
              اقلام انتخاب‌شده خود را بررسی کنید و اطلاعات تماس خود را برای دریافت قیمت و هماهنگی ارسال ثبت نمایید.
            </p>
          </div>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Cart Items Column */}
              <section className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-primary border-b border-outline-subtle pb-gutter-sm">
                    محصولات انتخاب‌شده
                  </h2>

                  {items.map((item, idx) => {
                    const product = getProduct(item.productId);
                    if (!product) return null;
                    const isLast = idx === items.length - 1;

                    return (
                      <div
                        key={product.id}
                        className={`flex flex-col sm:flex-row items-center justify-between gap-gutter-md ${
                          isLast ? '' : 'pb-gutter-md border-b border-outline-subtle'
                        }`}
                      >
                        <div className="flex items-center gap-gutter-md w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/product/${product.id}`)}
                            className="shrink-0 cursor-pointer"
                          >
                            <SafeImage
                              src={product.image}
                              alt={product.alt}
                              className="w-20 h-20 object-contain bg-surface-container rounded p-gutter-xs"
                            />
                          </button>
                          <div className="flex flex-col gap-gutter-xs">
                            <button
                              type="button"
                              onClick={() => onNavigate(`/product/${product.id}`)}
                              className="text-right font-title text-title-md text-primary hover:underline cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <span className="font-label text-label-sm text-on-surface-muted">
                              {product.brand}
                            </span>
                            <a
                              href={getTelegramProductUrl(product.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex self-start items-center gap-gutter-xs rounded bg-accent text-on-accent px-gutter-sm py-gutter-xs font-label text-label-sm hover:bg-warning-container"
                            >
                              <span>استعلام قیمت</span>
                            </a>
                          </div>
                        </div>

                        <div className="flex items-center gap-gutter-md">
                          <div className="inline-flex items-center rounded border border-outline-subtle bg-surface-container">
                            <button
                              type="button"
                              aria-label={`کاهش تعداد ${product.name}`}
                              onClick={() => decrementItem(product.id)}
                              className="px-gutter-sm py-gutter-xs font-title text-title-md text-primary hover:bg-surface-container-high cursor-pointer"
                            >
                              -
                            </button>
                            <span className="px-gutter-sm py-gutter-xs font-label text-label-lg text-primary tabular-nums">
                              {formatPersianNumber(item.quantity)}
                            </span>
                            <button
                              type="button"
                              aria-label={`افزایش تعداد ${product.name}`}
                              onClick={() => incrementItem(product.id)}
                              className="px-gutter-sm py-gutter-xs font-title text-title-md text-primary hover:bg-surface-container-high cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label={`حذف ${product.name}`}
                            onClick={() => removeItem(product.id)}
                            className="inline-flex items-center justify-center rounded bg-error-container text-on-error-container p-gutter-xs hover:opacity-80 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Disabled Price Calculation Notice */}
                <div className="bg-warning-container text-on-warning-container rounded-lg p-gutter-md flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                    info
                  </span>
                  <p className="font-body text-body-md">
                    محاسبه جمع کل، هزینه ارسال و درگاه پرداخت آنلاین تا زمان درج قیمت نهایی توسط مدیریت فروشگاه غیرفعال است. پس از ثبت درخواست، قیمت اقلام از طریق پشتیبانی تلگرام یا تماس تلفنی اعلام خواهد شد.
                  </p>
                </div>
              </section>

              {/* Checkout / Order Inquiry Form Column */}
              <section className="lg:col-span-5 bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-primary border-b border-outline-subtle pb-gutter-sm">
                  فرم ثبت درخواست و مشخصات ارسال
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-primary">
                      نام و نام خانوادگی
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: علی رضایی"
                      className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-primary">
                      شماره تماس (موبایل یا تلگرام)
                    </span>
                    <input
                      type="tel"
                      required
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="۰۹۱۲۰۰۰۰۰۰۰"
                      className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-primary">
                      نشانی دقیق ارسال
                    </span>
                    <textarea
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="استان، شهر، خیابان، پلاک و کد پستی..."
                      className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  {/* Order Summary (No Prices) */}
                  <div className="bg-surface-container rounded-lg p-gutter-md border border-outline-subtle flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-primary">
                      خلاصه درخواست
                    </span>
                    <div className="flex items-center justify-between font-body text-body-md text-on-surface-muted">
                      <span>تعداد کل اقلام:</span>
                      <span className="font-label text-label-lg text-primary tabular-nums">
                        {formatPersianNumber(totalQuantity)} عدد
                      </span>
                    </div>
                    <div className="flex items-center justify-between font-body text-body-md text-on-surface-muted">
                      <span>وضعیت قیمت‌گذاری:</span>
                      <span className="font-label text-label-sm text-primary">
                        تعیین پس از استعلام قیمت
                      </span>
                    </div>
                  </div>

                  {/* Payment Method Placeholder */}
                  <div className="bg-surface-container rounded-lg p-gutter-md border border-outline-subtle flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-title-lg text-primary"
                        aria-hidden="true"
                      >
                        payments
                      </span>
                      <span className="font-label text-label-lg text-primary">
                        روش پرداخت (آماده اتصال در آینده)
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-on-surface-muted">
                      هماهنگی پس از استعلام
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-accent text-on-accent px-gutter-lg py-gutter-md shadow-sm hover:bg-warning-container cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-label text-label-lg">
                      ثبت درخواست سفارش و استعلام قیمت
                    </span>
                  </button>

                  <a
                    href={TELEGRAM_SUPPORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-primary text-on-primary px-gutter-lg py-gutter-sm hover:opacity-90"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                    <span className="font-label text-label-lg">
                      استعلام قیمت مستقیم در تلگرام
                    </span>
                  </a>
                </form>

                {submittedRef && (
                  <div className="rounded-lg bg-success-container text-on-success-container p-gutter-md font-body text-body-md flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md">
                      درخواست شما با موفقیت ثبت شد (کد پیگیری: {submittedRef})
                    </span>
                    <span>
                      همکاران ما در اسرع وقت برای اعلام قیمت و هماهنگی ارسال با شماره {phone} تماس خواهند گرفت.
                    </span>
                  </div>
                )}
              </section>
            </div>
          ) : (
            <div className="bg-surface rounded-xl border border-outline-subtle p-section text-center flex flex-col items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface-muted p-gutter-lg">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  remove_shopping_cart
                </span>
              </span>
              <h2 className="font-headline text-headline-md text-primary">
                سبد خرید شما خالی است
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-md">
                برای انتخاب دارو یا مکمل کبوتر و ثبت استعلام قیمت، وارد صفحه فروشگاه شوید.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="rounded bg-accent text-on-accent px-gutter-xl py-gutter-sm font-label text-label-lg hover:bg-warning-container cursor-pointer"
              >
                مشاهده محصولات فروشگاه
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer variant="compact" onNavigate={onNavigate} />
    </div>
  );
}
