
import type { Metadata } from "next";
import Link from "next/link";

import styles from "./Contact.module.scss";

const contactInfo = {
  address:
    "شهر صنعتی اراک، روبه‌روی پارک باران، خیابان جهان‌آفرین، پارکینگ چهارم غربی، دفتر توزیع محصولات پوشاتک",
  phones: ["09186936959", "09910396081"],
};

// تبدیل ارقام انگلیسی به فارسی برای نمایش
const toPersianNumber = (value: string) =>
  value.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  contactInfo.address + "، اراک، ایران"
)}`;

export const metadata: Metadata = {
  title: "تماس با پوشاتک | آدرس و شماره تلفن فروشگاه",
  description:
    "راه‌های ارتباط با پوشاتک؛ آدرس دفتر توزیع در شهر صنعتی اراک، شماره‌های تماس و پشتیبانی مشتریان. ارسال رایگان در اراک و توزیع محصولات در سراسر ایران.",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    title: "تماس با پوشاتک | ارتباط با ما",
    description:
      "برای خرید، پیگیری سفارش و همکاری با پوشاتک از طریق شماره‌های تماس یا مراجعه به دفتر توزیع در اراک با ما در ارتباط باشید.",
    url: "/contact/",
    type: "website",
    locale: "fa_IR",
  },
};

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "تماس با پوشاتک",
    description:
      "اطلاعات تماس، آدرس دفتر توزیع و راه‌های ارتباط با فروشگاه پوشاتک.",
    inLanguage: "fa-IR",
    mainEntity: {
      "@type": "Organization",
      name: "پوشاتک",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "شهر صنعتی اراک، روبه‌روی پارک باران، خیابان جهان‌آفرین، پارکینگ چهارم غربی، دفتر توزیع محصولات پوشاتک",
        addressLocality: "اراک",
        addressCountry: "IR",
      },
      contactPoint: contactInfo.phones.map((phone) => ({
        "@type": "ContactPoint",
        telephone: `+98${phone.slice(1)}`,
        contactType: "customer service",
        availableLanguage: ["Persian"],
      })),
    },
  };

  return (
    <main className={styles["contact-page"]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className={styles["contact-page__container"]}>
        <nav
          className={styles["contact-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">تماس با ما</span>
        </nav>

        {/* Hero */}
        <header className={styles["contact-hero"]}>
          <span className={styles["contact-hero__eyebrow"]}>
            همیشه آماده شنیدن صدای شما هستیم
          </span>

          <h1 className={styles["contact-hero__title"]}>
            با پوشاتک در ارتباط باشید
          </h1>

          <p className={styles["contact-hero__description"]}>
            برای خرید محصولات، پیگیری سفارش‌ها، دریافت راهنمایی
            یا همکاری با تولیدکنندگان، می‌توانید از راه‌های
            ارتباطی زیر با ما در تماس باشید.
          </p>
        </header>

        {/* Contact information */}
        <section
          className={styles["contact-info"]}
          aria-label="اطلاعات تماس پوشاتک"
        >
          <article className={styles["contact-card"]}>
            <span className={styles["contact-card__icon"]} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.06 10.9a16 16 0 0 0 4.04 4.04l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <h2 className={styles["contact-card__title"]}>
              تماس تلفنی
            </h2>

            <p className={styles["contact-card__description"]}>
              برای ارتباط مستقیم با پوشاتک با یکی از شماره‌های زیر تماس بگیرید.
            </p>

            <div className={styles["contact-card__phones"]}>
              {contactInfo.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className={styles["contact-card__phone"]}
                  dir="ltr"
                >
                  {toPersianNumber(phone)}
                </a>
              ))}
            </div>
          </article>

          <article className={styles["contact-card"]}>
            <span className={styles["contact-card__icon"]} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
            </span>

            <h2 className={styles["contact-card__title"]}>
              آدرس دفتر توزیع
            </h2>

            <address className={styles["contact-card__address"]}>
              {contactInfo.address}
            </address>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles["contact-card__map-link"]}
            >
              مشاهده آدرس روی نقشه
              <span aria-hidden="true">←</span>
            </a>
          </article>
        </section>

        {/* Location */}
        <section
          className={styles["contact-location"]}
          aria-labelledby="contact-location-title"
        >
          <div className={styles["contact-location__content"]}>
            <span className={styles["contact-location__eyebrow"]}>
              دفتر توزیع پوشاتک
            </span>

            <h2
              id="contact-location-title"
              className={styles["contact-location__title"]}
            >
              از اراک، در کنار مشتریان سراسر ایران
            </h2>

            <p className={styles["contact-location__description"]}>
              دفتر توزیع محصولات پوشاتک در شهر صنعتی اراک قرار دارد.
              ما از اینجا تلاش می‌کنیم سفارش‌های مشتریان را برای
              ارسال به نقاط مختلف کشور آماده کنیم.
            </p>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles["contact-location__button"]}
            >
              مسیریابی دفتر پوشاتک
              <span aria-hidden="true">←</span>
            </a>
          </div>

          <div className={styles["contact-location__details"]}>
            <span className={styles["contact-location__detail-label"]}>
              نشانی کامل
            </span>

            <p>{contactInfo.address}</p>

            <span className={styles["contact-location__detail-label"]}>
              شماره‌های تماس
            </span>

            <div className={styles["contact-location__phones"]}>
              {contactInfo.phones.map((phone) => (
                <a key={phone} href={`tel:${phone}`} dir="ltr">
                  {toPersianNumber(phone)}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section
          className={styles["contact-services"]}
          aria-labelledby="contact-services-title"
        >
          <div className={styles["contact-services__header"]}>
            <span className={styles["contact-services__eyebrow"]}>
              همراه شما در خرید
            </span>

            <h2
              id="contact-services-title"
              className={styles["contact-services__title"]}
            >
              خدمات پوشاتک برای مشتریان
            </h2>
          </div>

          <div className={styles["contact-services__grid"]}>
            <article className={styles["contact-services__item"]}>
              <span aria-hidden="true">🚚</span>
              <h3>ارسال رایگان در اراک</h3>
              <p>
                سفارش‌های مشتریان شهر اراک با امکان ارسال رایگان
                ارائه می‌شود.
              </p>
            </article>

            <article className={styles["contact-services__item"]}>
              <span aria-hidden="true">📦</span>
              <h3>ارسال به سراسر ایران</h3>
              <p>
                مشتریان شهرهای مختلف کشور می‌توانند محصولات
                پوشاتک را سفارش دهند.
              </p>
            </article>

            <article className={styles["contact-services__item"]}>
              <span aria-hidden="true">🤝</span>
              <h3>همکاری با تولیدکنندگان</h3>
              <p>
                برای معرفی محصولات و بررسی فرصت‌های همکاری
                می‌توانید با ما تماس بگیرید.
              </p>
            </article>
          </div>
        </section>

        {/* Final CTA */}
        <section className={styles["contact-cta"]}>
          <h2 className={styles["contact-cta__title"]}>
            خوشحال می‌شویم صدای شما را بشنویم.
          </h2>

          <p className={styles["contact-cta__description"]}>
            اگر پرسشی دارید یا برای خرید به راهنمایی نیاز دارید،
            با ما تماس بگیرید. همراهی شما انگیزه ادامه مسیر پوشاتک است.
          </p>

          <div className={styles["contact-cta__actions"]}>
            <a
              href={`tel:${contactInfo.phones[0]}`}
              className={styles["contact-cta__button"]}
              dir="ltr"
            >
              تماس با پوشاتک
            </a>

            <Link
              href="/category/"
              className={styles["contact-cta__secondary"]}
            >
              مشاهده محصولات
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
