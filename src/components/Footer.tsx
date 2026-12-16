import {
  BRAND_LOGO_URL,
  CATEGORIES,
  TELEGRAM_SUPPORT_URL,
} from '../data/products';
import { SafeImage } from './SafeImage';

interface FooterProps {
  variant?: 'full' | 'compact';
  onNavigate: (path: string) => void;
}

export function Footer({ variant = 'full', onNavigate }: FooterProps) {
  if (variant === 'compact') {
    return (
      <footer className="bg-primary text-on-primary pt-section pb-gutter-xl mt-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex items-center gap-gutter-sm cursor-pointer"
          >
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="لوگوی AZ | دارو و مکمل کبوتر"
              className="h-10 w-10 object-contain rounded bg-surface p-gutter-xs"
              fallbackIcon="pets"
            />
            <span className="font-title text-title-md text-on-primary">
              AZ | دارو و مکمل کبوتر
            </span>
          </button>
          <p className="font-label text-label-sm text-primary-soft text-center">
            فروش داروهای دامپزشکی تحت نظارت و صرفاً برای خریداران مجاز قانونی انجام می‌شود.
          </p>
          <p className="font-label text-label-sm text-accent shrink-0">
            © ۱۴۰۵ AZ | دارو و مکمل کبوتر
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-primary text-on-primary pt-section pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-outline">
          {/* Brand Info */}
          <div className="flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-gutter-sm text-right cursor-pointer"
            >
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="لوگوی AZ | دارو و مکمل کبوتر"
                className="h-14 w-14 object-contain rounded bg-surface p-gutter-xs"
                fallbackIcon="pets"
              />
              <span className="font-title text-title-lg text-on-primary">
                AZ | دارو و مکمل کبوتر
              </span>
            </button>
            <p className="font-body text-body-md text-primary-soft">
              فروشگاه و کاتالوگ تخصصی دارو، مکمل‌های غذایی، ویتامین‌ها و تجهیزات نگهداری کبوتر با اطلاعات شفاف تولیدکننده.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-gutter-sm items-start">
            <h3 className="font-title text-title-md text-accent mb-gutter-xs">
              دسترسی سریع
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
            >
              خانه
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/shop')}
              className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
            >
              فروشگاه محصولات
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/cart')}
              className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
            >
              سبد خرید و ثبت درخواست
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about#faq')}
              className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
            >
              سوالات متداول
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about#shipping')}
              className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
            >
              شرایط ارسال و مرجوعی
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/about#privacy')}
              className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
            >
              حریم خصوصی
            </button>
          </div>

          {/* Product Categories */}
          <div className="flex flex-col gap-gutter-sm items-start">
            <h3 className="font-title text-title-md text-accent mb-gutter-xs">
              دسته‌بندی محصولات
            </h3>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate(`/shop?cat=${cat.id}`)}
                className="font-body text-body-md text-primary-soft hover:text-accent cursor-pointer"
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-accent mb-gutter-xs">
              اطلاعات تماس (قابل ویرایش)
            </h3>
            <p className="font-body text-body-md text-primary-soft">
              تلفن پشتیبانی:{' '}
              <a
                href="tel:09123797499"
                dir="ltr"
                className="inline-block tabular-nums hover:text-accent"
              >
                09123797499
              </a>
            </p>
            <p className="font-body text-body-md text-primary-soft">
              تلگرام و واتساپ استعلام قیمت: @AZ_Pigeon_Support
            </p>
            <p className="font-body text-body-md text-primary-soft">
              نشانی: تهران، یافت‌آباد، خیابان غفاری
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تلگرام"
                className="inline-flex items-center justify-center rounded-full bg-surface-container text-primary p-gutter-xs hover:bg-accent transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/about#contact')}
                aria-label="اینستاگرام و تماس"
                className="inline-flex items-center justify-center rounded-full bg-surface-container text-primary p-gutter-xs hover:bg-accent transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Veterinary Compliance */}
        <div className="pt-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-md">
          <p className="font-label text-label-sm text-primary-soft">
            توجه قانونی و دامپزشکی: فروش داروهای دامپزشکی تحت نظارت و صرفاً برای خریداران مجاز قانونی انجام می‌شود. اطلاعات درج‌شده صرفاً بر اساس مشخصات تاییدشده تولیدکننده است.
          </p>
          <p className="font-label text-label-sm text-accent shrink-0">
            © ۱۴۰۵ AZ | دارو و مکمل کبوتر
          </p>
        </div>
      </div>
    </footer>
  );
}
