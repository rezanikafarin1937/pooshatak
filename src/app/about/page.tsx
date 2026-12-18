
import type { Metadata } from "next";
import Link from "next/link";

import styles from "./About.module.scss";

export const metadata: Metadata = {
  title: "درباره پوشاتک | داستان یک شروع، امید و تلاش",
  description:
    "داستان پوشاتک؛ شروع یک کسب‌وکار خانوادگی در شرایط دشوار اقتصادی، ارتباط با تولیدکنندگان، حمایت از کسب‌وکارهای داخلی، ارسال رایگان در اراک و توزیع محصولات در سراسر ایران.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "درباره پوشاتک | داستان یک شروع، امید و تلاش",
    description:
      "از یک خانواده چهار نفره و روزهای دشوار اقتصادی تا ساختن مسیری تازه برای ارتباط تولیدکنندگان و مشتریان در سراسر ایران.",
    url: "/about/",
    type: "website",
    locale: "fa_IR",
  },
};

const values = [
  {
    number: "01",
    title: "ارتباط با تولیدکنندگان",
    description:
      "ایجاد ارتباط سازنده با تولیدکنندگان و عرضه‌کنندگان برای معرفی بهتر محصولات و فراهم‌کردن فرصت‌های همکاری.",
  },
  {
    number: "02",
    title: "توجه به کیفیت",
    description:
      "تلاش برای انتخاب و معرفی محصولاتی که از نظر کیفیت، کاربرد و ارزش خرید بتوانند رضایت مشتری را جلب کنند.",
  },
  {
    number: "03",
    title: "احترام به مشتری",
    description:
      "ارائه اطلاعات روشن، بسته‌بندی مناسب و توجه به تجربه مشتری از زمان انتخاب محصول تا دریافت سفارش.",
  },
  {
    number: "04",
    title: "توسعه کسب‌وکار",
    description:
      "حرکت به سمت ایجاد فرصت‌های همکاری بیشتر و کمک به معرفی محصولات تولیدکنندگان و کسب‌وکارهای داخلی.",
  },
];

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "درباره پوشاتک",
    description:
      "داستان شکل‌گیری پوشاتک، اهداف، ارزش‌ها و خدمات فروشگاه اینترنتی پوشاک.",
    inLanguage: "fa-IR",
    mainEntity: {
      "@type": "Organization",
      name: "پوشاتک",
      description:
        "فروشگاه اینترنتی پوشاک با هدف ارتباط با تولیدکنندگان و عرضه محصولات در سراسر ایران.",
    },
  };

  return (
    <main className={styles["about-page"]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className={styles["about-page__container"]}>
        <nav
          className={styles["about-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">درباره ما</span>
        </nav>

        {/* Hero */}
        <header className={styles["about-hero"]}>
          <span className={styles["about-hero__eyebrow"]}>
            داستان پوشاتک؛ داستان امید و تلاش
          </span>

          <h1 className={styles["about-hero__title"]}>
            گاهی یک شروع کوچک،
            <span> آغاز یک اتفاق بزرگ است.</span>
          </h1>

          <p className={styles["about-hero__description"]}>
            پوشاتک فقط یک فروشگاه اینترنتی پوشاک نیست؛
            داستان تلاش یک خانواده چهار نفره است که در روزهای سخت،
            تصمیم گرفتند به‌جای منتظر ماندن برای تغییر شرایط،
            خودشان برای ساختن آینده‌ای بهتر قدم بردارند.
          </p>

          <Link
            href="/category/"
            className={styles["about-hero__button"]}
          >
            مشاهده محصولات
            <span aria-hidden="true">←</span>
          </Link>
        </header>

        {/* Story */}
        <section
          className={styles["about-story"]}
          aria-labelledby="about-story-title"
        >
          <div className={styles["about-story__content"]}>
            <span className={styles["about-story__eyebrow"]}>
              نقطه شروع ما
            </span>

            <h2
              id="about-story-title"
              className={styles["about-story__title"]}
            >
              از روزهای سخت تا تصمیم برای ساختن
            </h2>

            <p>
              پشت شروع پوشاتک، یک خانواده چهار نفره قرار دارد؛
              خانواده‌ای مثل بسیاری از خانواده‌های دیگر که با
              دغدغه‌های زندگی، هزینه‌های روزمره و نگرانی آینده
              روبه‌رو بوده است.
            </p>

            <p>
              بیکاری و شرایط دشوار اقتصادی، روزهایی را رقم زده بود
              که تأمین هزینه‌های زندگی به دغدغه‌ای جدی تبدیل شده بود.
              در چنین شرایطی، پیدا کردن راهی برای کسب درآمد پایدار
              و ساختن آینده‌ای بهتر، دیگر فقط یک آرزو نبود؛
              به یک ضرورت تبدیل شده بود.
            </p>

            <p>
              اما ما باور داشتیم که حتی در سخت‌ترین شرایط هم
              می‌توان از یک نقطه کوچک شروع کرد. شاید مسیر آسان
              نباشد، شاید امکانات محدود باشند، اما تلاش و امید
              می‌توانند اولین قدم‌های یک تغییر واقعی باشند.
            </p>

            <p>
              همین فکر، جرقه شکل‌گیری پوشاتک شد؛ تصمیمی برای شروع
              یک کسب‌وکار خانوادگی، یادگیری، تلاش و ساختن مسیری
              که بتواند به‌تدریج بزرگ‌تر و پربارتر شود.
            </p>
          </div>

          <div className={styles["about-story__quote"]}>
            <span className={styles["about-story__quote-mark"]}>
              “
            </span>

            <blockquote>
              قرار نیست همیشه شرایط برای شروع آماده باشد؛
              گاهی باید با همان امکاناتی که داریم شروع کنیم
              و برای بهترشدن تلاش کنیم.
            </blockquote>

            <span className={styles["about-story__quote-caption"]}>
              باور ما در مسیر پوشاتک
            </span>
          </div>
        </section>

        {/* Entrepreneurship */}
        <section
          className={styles["about-mission"]}
          aria-labelledby="about-mission-title"
        >
          <div className={styles["about-mission__header"]}>
            <span className={styles["about-mission__eyebrow"]}>
              فراتر از یک فروشگاه
            </span>

            <h2
              id="about-mission-title"
              className={styles["about-mission__title"]}
            >
              می‌خواهیم با هم رشد کنیم
            </h2>

            <p className={styles["about-mission__description"]}>
              هدف پوشاتک تنها فروش محصولات نیست. ما می‌خواهیم
              میان تولیدکنندگان، عرضه‌کنندگان و مشتریان ارتباطی
              ساده‌تر و مؤثرتر ایجاد کنیم.
            </p>
          </div>

          <div className={styles["about-mission__content"]}>
            <article className={styles["about-mission__item"]}>
              <span className={styles["about-mission__number"]}>
                01
              </span>

              <h3>ارتباط با تولیدکنندگان</h3>

              <p>
                هر تولیدکننده برای ساخت محصول خود زمان، انرژی
                و سرمایه صرف می‌کند. ما می‌خواهیم بستری فراهم
                کنیم تا محصولات باکیفیت بهتر دیده شوند و راهی
                برای رسیدن به مشتریان بیشتری پیدا کنند.
              </p>
            </article>

            <article className={styles["about-mission__item"]}>
              <span className={styles["about-mission__number"]}>
                02
              </span>

              <h3>فرصت برای همشهریان</h3>

              <p>
                ما از اراک شروع کرده‌ایم و دوست داریم رشد پوشاتک
                به فرصتی برای همکاری با همشهریان، فعالان بازار
                و کسب‌وکارهای محلی تبدیل شود.
              </p>
            </article>

            <article className={styles["about-mission__item"]}>
              <span className={styles["about-mission__number"]}>
                03
              </span>

              <h3>دسترسی مشتریان در سراسر ایران</h3>

              <p>
                فاصله جغرافیایی نباید مانع انتخاب و خرید باشد.
                هدف ما این است که محصولات پوشاتک در اختیار
                مشتریان شهرهای مختلف ایران قرار بگیرد.
              </p>
            </article>
          </div>
        </section>

        {/* Quality */}
        <section
          className={styles["about-quality"]}
          aria-labelledby="about-quality-title"
        >
          <div className={styles["about-quality__content"]}>
            <span className={styles["about-quality__eyebrow"]}>
              اعتماد شما، سرمایه ما
            </span>

            <h2
              id="about-quality-title"
              className={styles["about-quality__title"]}
            >
              کیفیت، بسته‌بندی و رضایت مشتری
            </h2>

            <p>
              ما می‌دانیم خرید اینترنتی زمانی لذت‌بخش است که
              مشتری با خیال راحت انتخاب کند و محصولی متناسب
              با انتظار خود تحویل بگیرد.
            </p>

            <p>
              به همین دلیل، معرفی درست محصولات، توجه به جزئیات،
              بسته‌بندی مرتب و ارسال مناسب سفارش‌ها برای ما
              اهمیت دارد.
            </p>

            <p>
              نظرات و پیشنهادهای شما بخشی از مسیر پیشرفت ماست.
              ما می‌خواهیم با شنیدن صدای مشتریان، خدمات خود را
              بهتر کنیم و تجربه خرید مطمئن‌تری بسازیم.
            </p>
          </div>

          <div className={styles["about-quality__points"]}>
            <div className={styles["about-quality__point"]}>
              <span>✓</span>
              <p>توجه به کیفیت و مشخصات محصولات</p>
            </div>

            <div className={styles["about-quality__point"]}>
              <span>✓</span>
              <p>بسته‌بندی مناسب و مرتب سفارش‌ها</p>
            </div>

            <div className={styles["about-quality__point"]}>
              <span>✓</span>
              <p>توجه به تجربه و رضایت مشتری</p>
            </div>

            <div className={styles["about-quality__point"]}>
              <span>✓</span>
              <p>تلاش برای ارائه خدمات بهتر</p>
            </div>
          </div>
        </section>

        {/* Delivery */}
        <section
          className={styles["about-delivery"]}
          aria-labelledby="about-delivery-title"
        >
          <div className={styles["about-delivery__header"]}>
            <span className={styles["about-delivery__eyebrow"]}>
              از اراک تا سراسر ایران
            </span>

            <h2
              id="about-delivery-title"
              className={styles["about-delivery__title"]}
            >
              محصولات پوشاتک، نزدیک‌تر از همیشه
            </h2>

            <p className={styles["about-delivery__description"]}>
              ما از شهر اراک شروع کرده‌ایم، اما می‌خواهیم
              محصولاتمان در دسترس مشتریان سراسر ایران باشد.
            </p>
          </div>

          <div className={styles["about-delivery__cards"]}>
            <article className={styles["about-delivery__card"]}>
              <span
                className={styles["about-delivery__icon"]}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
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

              <h3>ارسال رایگان در اراک</h3>

              <p>
                برای مشتریان شهر اراک، ارسال سفارش‌ها رایگان است.
                می‌خواهیم خرید از پوشاتک برای همشهریانمان
                آسان‌تر و به‌صرفه‌تر باشد.
              </p>
            </article>

            <article className={styles["about-delivery__card"]}>
              <span
                className={styles["about-delivery__icon"]}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 7h11v11H3z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 11h4l3 3v4h-7z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="7.5"
                    cy="19"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <circle
                    cx="17.5"
                    cy="19"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                </svg>
              </span>

              <h3>توزیع در سراسر ایران</h3>

              <p>
                مشتریان شهرهای مختلف ایران می‌توانند محصولات
                پوشاتک را سفارش دهند و از خدمات ارسال فروشگاه
                استفاده کنند.
              </p>
            </article>
          </div>
        </section>

        {/* Values */}
        <section
          className={styles["about-values"]}
          aria-labelledby="about-values-title"
        >
          <div className={styles["about-values__header"]}>
            <span className={styles["about-values__eyebrow"]}>
              اصول ما
            </span>

            <h2
              id="about-values-title"
              className={styles["about-values__title"]}
            >
              پوشاتک بر پایه چه ارزش‌هایی پیش می‌رود؟
            </h2>
          </div>

          <div className={styles["about-values__grid"]}>
            {values.map((value) => (
              <article
                className={styles["about-values__card"]}
                key={value.number}
              >
                <span className={styles["about-values__number"]}>
                  {value.number}
                </span>

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className={styles["about-cta"]}>
          <span className={styles["about-cta__eyebrow"]}>
            ادامه این داستان با همراهی شما
          </span>

          <h2 className={styles["about-cta__title"]}>
            ما تازه در ابتدای مسیر هستیم.
          </h2>

          <p className={styles["about-cta__description"]}>
            هر خرید، هر پیشنهاد و هر تجربه‌ای که با ما به اشتراک
            می‌گذارید، به ما کمک می‌کند قدم بعدی را محکم‌تر برداریم.
            امیدواریم پوشاتک در کنار شما، به مسیری برای رشد،
            همکاری و فرصت‌های بهتر تبدیل شود.
          </p>

          <Link
            href="/category/"
            className={styles["about-cta__button"]}
          >
            شروع یک خرید خوب
            <span aria-hidden="true">←</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
