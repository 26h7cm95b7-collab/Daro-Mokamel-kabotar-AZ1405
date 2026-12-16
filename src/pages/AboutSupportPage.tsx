import React, { useState } from 'react';
import { TELEGRAM_SUPPORT_URL } from '../data/products';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface AboutSupportPageProps {
  activeSection?: 'about' | 'contact';
  onNavigate: (path: string) => void;
}

export function AboutSupportPage({
  activeSection = 'about',
  onNavigate,
}: AboutSupportPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container text-on-surface font-body">
      <Header
        activeRoute="about"
        activeAboutSection={activeSection}
        onNavigate={onNavigate}
        showSearch={false}
        noticeVariant="none"
      />

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-5xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          {/* About Us */}
          <section
            id="about"
            className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <h1 className="font-headline text-headline-lg text-primary">
              درباره AZ | دارو و مکمل کبوتر
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted leading-relaxed">
              فروشگاه تخصصی AZ | دارو و مکمل کبوتر با هدف تامین داروهای مجاز، مکمل‌های غذایی، ویتامین‌ها و تجهیزات استاندارد نگهداری کبوتر فعالیت می‌کند. اولویت ما ارائه اطلاعات شفاف تولیدکننده، حفظ اصالت کالا و پاسخگویی مستقیم به پرورش‌دهندگان است. (متن نمونه قابل ویرایش)
            </p>
          </section>

          {/* Contact Us & Telegram Support */}
          <section
            id="contact"
            className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg lg:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-primary">
                تماس با ما و پشتیبانی استعلام قیمت
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                اطلاعات زیر به صورت نمونه درج شده و توسط مدیر سایت قابل ویرایش است:
              </p>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface">
                <li className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    call
                  </span>
                  <span>
                    تلفن پشتیبانی:{' '}
                    <a href="tel:09123797499" dir="ltr" className="tabular-nums hover:underline">
                      09123797499
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    send
                  </span>
                  <span>تلگرام استعلام قیمت: @AZ_Pigeon_Support</span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">
                    location_on
                  </span>
                  <span>نشانی: تهران، یافت‌آباد، خیابان غفاری</span>
                </li>
              </ul>
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex self-start items-center gap-gutter-sm rounded bg-accent text-on-accent px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-warning-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>شروع گفتگو در تلگرام</span>
              </a>
            </div>

            <form onSubmit={handleContactSubmit} className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-primary">ارسال پیام سریع</h3>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="شماره تماس"
                className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="پیام یا نام محصول مورد نظر..."
                className="w-full rounded border border-outline-subtle bg-surface-container px-gutter-md py-gutter-sm text-body-md text-on-surface focus:bg-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="inline-flex self-start items-center justify-center rounded bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:opacity-90 cursor-pointer"
              >
                ارسال پیام
              </button>
              {sent && (
                <p className="rounded bg-success-container text-on-success-container px-gutter-md py-gutter-sm font-body text-body-md">
                  پیام شما با موفقیت ثبت شد. تیم پشتیبانی AZ در اسرع وقت پاسخگو خواهد بود.
                </p>
              )}
            </form>
          </section>

          {/* FAQ */}
          <section
            id="faq"
            className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <h2 className="font-headline text-headline-md text-primary">سوالات متداول</h2>
            <div className="flex flex-col gap-gutter-sm">
              <details
                className="rounded-lg border border-outline-subtle bg-surface-container p-gutter-md"
                open
              >
                <summary className="font-title text-title-md text-primary cursor-pointer">
                  چرا قیمت محصولات در سایت نمایش داده نمی‌شود؟
                </summary>
                <p className="font-body text-body-md text-on-surface-muted mt-gutter-sm">
                  به دلیل نوسانات تامین و واردات، استعلام قیمت به‌صورت لحظه‌ای از طریق دکمه «استعلام قیمت» و پشتیبانی تلگرام AZ انجام می‌شود.
                </p>
              </details>
              <details className="rounded-lg border border-outline-subtle bg-surface-container p-gutter-md">
                <summary className="font-title text-title-md text-primary cursor-pointer">
                  آیا فروش داروهای دامپزشکی شامل محدودیت قانونی است؟
                </summary>
                <p className="font-body text-body-md text-on-surface-muted mt-gutter-sm">
                  بله، عرضه داروهای مشمول ضوابط دامپزشکی صرفاً برای خریداران مجاز قانونی و با رعایت مقررات جاری انجام می‌شود.
                </p>
              </details>
            </div>
          </section>

          {/* Shipping & Returns + Privacy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <section
              id="shipping"
              className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h2 className="font-title text-title-lg text-primary">
                شرایط ارسال و مرجوعی
              </h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                ارسال سفارش‌ها پس از استعلام قیمت و تایید نهایی از طریق پست پیشتاز یا باربری معتبر انجام می‌شود. اقلام دارویی در صورت باز شدن پلمب یا نگهداری نامناسب پس از تحویل قابل مرجوع نیستند (متن نمونه قابل ویرایش).
              </p>
            </section>

            <section
              id="privacy"
              className="bg-surface rounded-xl border border-outline-subtle shadow-sm p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h2 className="font-title text-title-lg text-primary">
                حریم خصوصی و ضوابط قانونی
              </h2>
              <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
                اطلاعات تماس و نشانی ثبت‌شده کاربران صرفاً برای هماهنگی استعلام قیمت و ارسال سفارش استفاده شده و در اختیار اشخاص ثالث قرار نمی‌گیرد.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer variant="compact" onNavigate={onNavigate} />
    </div>
  );
}
