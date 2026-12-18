import Image from "next/image";
import Link from "next/link";

import { articles } from "@/data/articles";

import styles from "./LatestArticles.module.scss";

export default function LatestArticles() {
  const latestArticles = [...articles]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
    )
    .slice(0, 3);

  if (!latestArticles.length) return null;

  return (
    <section className={styles["latest-articles"]}>
      <div className={styles["latest-articles__container"]}>
        <div className={styles["latest-articles__header"]}>
          <div>
            <span className={styles["latest-articles__eyebrow"]}>
              مجله پوشاتک
            </span>

            <h2 className={styles["latest-articles__title"]}>
              تازه‌ترین مطالب و مقالات
            </h2>

            <p className={styles["latest-articles__description"]}>
              راهنمای خرید، نکات استایل و مطالب کاربردی دنیای پوشاک
            </p>
          </div>

          <Link
            href="/articles/"
            className={styles["latest-articles__all-link"]}
          >
            مشاهده همه مقالات
            <span aria-hidden="true">←</span>
          </Link>
        </div>

        <div className={styles["latest-articles__grid"]}>
          {latestArticles.map((article) => (
            <article
              key={article.id}
              className={styles["article-card"]}
            >
              <Link
                href={`/articles/${article.slug}/`}
                className={styles["article-card__image-link"]}
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={styles["article-card__image"]}
                />
              </Link>

              <div className={styles["article-card__content"]}>
                <span className={styles["article-card__category"]}>
                  {article.category}
                </span>

                <h3 className={styles["article-card__title"]}>
                  <Link href={`/articles/${article.slug}/`}>
                    {article.title}
                  </Link>
                </h3>

                <p className={styles["article-card__excerpt"]}>
                  {article.excerpt}
                </p>

                <div className={styles["article-card__footer"]}>
                  <span>{article.readingTime} دقیقه مطالعه</span>

                  <Link
                    href={`/articles/${article.slug}/`}
                    className={styles["article-card__read-more"]}
                  >
                    مطالعه مقاله
                    <span aria-hidden="true">←</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}