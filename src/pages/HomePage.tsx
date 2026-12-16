import {
  CATEGORIES,
  HERO_IMAGE_URL,
  PRODUCTS,
  TELEGRAM_SUPPORT_URL,
} from '../data/products';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featuredOnHome).sort(
    (a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99)
  );

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry-support');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        activeRoute="home"
        onNavigate={onNavigate}
        onInquiryClick={scrollToInquiry}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-on-primary py-section">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex self-start items-center gap-gutter-xs rounded-full bg-accent text-on-accent px-gutter-md py-gutter-xs">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-sm">
                  برای اولین بار؛ داروهای بسیار باکیفیت از بهترین برندها
                </span>
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                سلامتی کبوترهای شما، اولویت ماست
              </h1>
              <p className="font-body text-body-lg text-primary-soft max-w-prose text-pretty">
                انواع دارو، مکمل و محصولات مراقبتی کبوتر — همه محصولات از چین به صورت قانونی وارد شده است و همراه با مشخصات دقیق تولیدکننده و امکان استعلام قیمت سریع عرضه می‌شوند.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/shop')}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded bg-accent text-on-accent px-gutter-xl py-gutter-md shadow-sm transition-colors duration-state-change hover:bg-warning-container cursor-pointer"
                >
                  <span className="font-label text-label-lg">مشاهده محصولات</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_back
                  </span>
                </button>
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline bg-primary text-on-primary px-gutter-lg py-gutter-md transition-opacity duration-state-change hover:opacity-90 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-accent"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <span className="font-label text-label-lg">
                    استعلام قیمت در تلگرام و واتساپ
                  </span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-outline shadow-md">
                <SafeImage
                  src={HERO_IMAGE_URL}
                  alt="کبوتر سالم در کنار محصولات تخصصی دارو و مکمل کبوتر"
                  className="w-full h-auto object-cover"
                  fallbackIcon="pets"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Product Categories (6 Categories) */}
        <section id="categories" className="py-section bg-surface-container">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
              <div>
                <h2 className="font-headline text-headline-lg text-primary mb-gutter-xs">
                  دسته‌بندی محصولات
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  برای اولین بار؛ داروهای بسیار باکیفیت از بهترین شرکت‌های تخصصی کبوتر (همه محصولات از چین به صورت قانونی وارد شده است)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs cursor-pointer"
              >
                <span>مشاهده همه در فروشگاه</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-md items-stretch">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onNavigate(`/shop?cat=${category.id}`)}
                  className="h-full bg-surface rounded-lg border border-outline-subtle shadow-sm p-gutter-lg flex flex-col items-center text-center gap-gutter-sm transition-shadow duration-state-change hover:shadow-md cursor-pointer"
                >
                  <span
                    className={`inline-flex items-center justify-center rounded-full p-gutter-md ${
                      category.badgeStyle === 'primary'
                        ? 'bg-primary-soft text-on-primary-soft'
                        : 'bg-accent-soft text-on-accent-soft'
                    }`}
                  >
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {category.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-md text-primary">
                    {category.title}
                  </h3>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products (NO PRICES — Price Inquiry Button Only) */}
        <section className="py-section bg-surface">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
              <div>
                <h2 className="font-headline text-headline-lg text-primary mb-gutter-xs">
                  محصولات منتخب
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  برای دریافت قیمت روز و مشاوره خرید، روی دکمه «استعلام قیمت» کلیک کنید
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="font-label text-label-lg text-primary hover:underline inline-flex items-center gap-gutter-xs cursor-pointer"
              >
                <span>مشاهده تمام محصولات</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="home"
                  onNavigate={onNavigate}
                  onInquiryClick={scrollToInquiry}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us (4 Benefits) */}
        <section className="py-section bg-surface-container">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="mb-gutter-xl">
              <h2 className="font-headline text-headline-lg text-primary mb-gutter-xs">
                چرا AZ | دارو و مکمل کبوتر؟
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-balance">
                تعهد ما به شفافیت، اصالت کالا و همراهی با پرورش‌دهندگان کبوتر
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="h-full bg-surface rounded-lg border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start items-center justify-center rounded-md bg-accent-soft text-on-accent-soft p-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    category
                  </span>
                </span>
                <h3 className="font-title text-title-md text-primary">تنوع محصولات</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  پوشش کامل داروهای تخصصی، مکمل‌های غذایی، ویتامین‌ها و تجهیزات نگهداری.
                </p>
              </article>

              <article className="h-full bg-surface rounded-lg border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start items-center justify-center rounded-md bg-primary-soft text-on-primary-soft p-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    shopping_bag
                  </span>
                </span>
                <h3 className="font-title text-title-md text-primary">خرید آسان</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  ثبت سریع درخواست سفارش و استعلام قیمت بدون مراحل پیچیده در موبایل و دسکتاپ.
                </p>
              </article>

              <article className="h-full bg-surface rounded-lg border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start items-center justify-center rounded-md bg-accent-soft text-on-accent-soft p-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    support_agent
                  </span>
                </span>
                <h3 className="font-title text-title-md text-primary">پشتیبانی مشتریان</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  پاسخگویی مستقیم از طریق تلگرام و تماس تلفنی برای استعلام موجودی و قیمت.
                </p>
              </article>

              <article className="h-full bg-surface rounded-lg border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start items-center justify-center rounded-md bg-primary-soft text-on-primary-soft p-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    verified_user
                  </span>
                </span>
                <h3 className="font-title text-title-md text-primary">
                  ارائه اطلاعات شفاف محصولات
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  درج مشخصات بسته‌بندی، برند و اطلاعات تولیدکننده بدون ادعاهای غیرعلمی.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Golden-Yellow Promotional Banner */}
        <section id="inquiry-support" className="py-section bg-accent text-on-accent">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col lg:flex-row items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="inline-flex self-start items-center rounded-full bg-surface text-primary px-gutter-md py-gutter-xs font-label text-label-sm">
                پیشنهادهای ویژه و محصولات جدید
              </span>
              <h2 className="font-headline text-headline-lg text-on-accent text-balance">
                استعلام قیمت لحظه‌ای و اطلاع از موجودی جدیدترین محصولات
              </h2>
              <p className="font-body text-body-lg text-on-accent text-pretty">
                برای دریافت لیست قیمت روز، شرایط ارسال و ثبت سفارش عمده یا تکی، مستقیماً با پشتیبانی تلگرام AZ | دارو و مکمل کبوتر در ارتباط باشید.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-sm transition-opacity duration-state-change hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  send
                </span>
                <span className="font-label text-label-lg">استعلام قیمت در تلگرام</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/cart')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-primary bg-surface text-primary px-gutter-lg py-gutter-md transition-colors duration-state-change hover:bg-surface-container cursor-pointer"
              >
                <span className="font-label text-label-lg">ثبت لیست سفارش</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="full" onNavigate={onNavigate} />
    </div>
  );
}
