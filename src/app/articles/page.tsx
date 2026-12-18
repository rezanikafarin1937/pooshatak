
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { articles } from "@/data/articles";

import styles from "./Articles.module.scss";

export const metadata: Metadata = {
  title: "مجله پوشاتک | راهنمای خرید، مد و استایل",
  description:
    "در مجله پوشاتک جدیدترین مطالب آموزشی، راهنمای خرید پوشاک، انتخاب سایز لباس و اصول مد و استایل را بخوانید.",
  alternates: {
    canonical: "/articles/",
  },
  openGraph: {
    title: "مجله پوشاتک | راهنمای خرید، مد و استایل",
    description:
      "مطالب آموزشی و راهنمای کاربردی برای انتخاب پوشاک و داشتن استایلی زیبا و متناسب.",
    url: "/articles/",
    type: "website",
  },
};

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default function ArticlesPage() {
  return (
    <main className={styles["articles-page"]}>
      <div className={styles["articles-page__container"]}>
        <header className={styles["articles-page__header"]}>
          <span className={styles["articles-page__eyebrow"]}>
            POOSHTAK MAGAZINE
          </span>

          <h1 className={styles["articles-page__title"]}>
            مجله پوشاتک
          </h1>

          <p className={styles["articles-page__description"]}>
            دنیای مد، پوشاک و استایل را با پوشاتک بهتر بشناسید.
            در اینجا می‌توانید راهنمای خرید، نکات کاربردی انتخاب
            لباس و مطالب آموزشی مرتبط با پوشاک را مطالعه کنید.
          </p>
        </header>

        <section
          className={styles["articles-page__section"]}
          aria-labelledby="articles-heading"
        >
          <div className={styles["articles-page__section-header"]}>
            <div>
              <h2
                id="articles-heading"
                className={styles["articles-page__section-title"]}
              >
                همه مقالات
              </h2>

              <p className={styles["articles-page__section-description"]}>
                مطالب کاربردی برای انتخاب بهتر و خرید آگاهانه‌تر
              </p>
            </div>

            <span className={styles["articles-page__count"]}>
              {articles.length.toLocaleString("fa-IR")} مقاله
            </span>
          </div>

          {articles.length > 0 ? (
            <div className={styles["articles-page__grid"]}>
              {articles.map((article) => (
                <article
                  key={article.id}
                  className={styles["article-card"]}
                >
                  <Link
                    href={`/articles/${article.slug}/`}
                    className={styles["article-card__link"]}
                  >
                    <div className={styles["article-card__image-wrapper"]}>
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="
                          (max-width: 575px) 100vw,
                          (max-width: 991px) 50vw,
                          33vw
                        "
                        className={styles["article-card__image"]}
                      />
                    </div>

                    <div className={styles["article-card__content"]}>
                      <div className={styles["article-card__meta"]}>
                        <span className={styles["article-card__category"]}>
                          {article.category}
                        </span>

                        <span className={styles["article-card__reading-time"]}>
                          {article.readingTime.toLocaleString("fa-IR")} دقیقه مطالعه
                        </span>
                      </div>

                      <h3 className={styles["article-card__title"]}>
                        {article.title}
                      </h3>

                      <p className={styles["article-card__excerpt"]}>
                        {article.excerpt}
                      </p>

                      <div className={styles["article-card__footer"]}>
                        <time dateTime={article.publishedAt}>
                          {dateFormatter.format(
                            new Date(`${article.publishedAt}T12:00:00`)
                          )}
                        </time>

                        <span className={styles["article-card__read-more"]}>
                          مطالعه مقاله
                          <span aria-hidden="true">←</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className={styles["articles-page__empty"]}>
              در حال حاضر مقاله‌ای برای نمایش وجود ندارد.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
