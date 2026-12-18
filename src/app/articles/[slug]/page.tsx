
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { articles } from "@/data/articles";
import type { Article } from "@/types/article";

import styles from "./ArticleDetail.module.scss";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T12:00:00`));
}

// Generate all article pages at build time
export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Dynamic SEO metadata
export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "مقاله پیدا نشد | پوشاتک",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${article.title} | مجله پوشاتک`,
    description: article.excerpt,
    authors: [{ name: article.author }],
    alternates: {
      canonical: `/articles/${article.slug}/`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/articles/${article.slug}/`,
      publishedTime: new Date(
        `${article.publishedAt}T12:00:00Z`
      ).toISOString(),
      authors: [article.author],
      images: [
        {
          url: article.image,
          alt: article.title,
        },
      ],
    },
  };
}

function getRelatedArticles(article: Article) {
  return articles
    .filter(
      (item) =>
        item.id !== article.id &&
        item.category === article.category
    )
    .slice(0, 2)
    .concat(
      articles
        .filter(
          (item) =>
            item.id !== article.id &&
            item.category !== article.category
        )
        .slice(0, 2)
    )
    .slice(0, 3);
}

export default async function ArticleDetailPage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article);

  const sections = article.content.filter(
    (section) => section.heading
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "پوشاتک",
    },
    articleSection: article.category,
    timeRequired: `PT${article.readingTime}M`,
    inLanguage: "fa-IR",
  };

  return (
    <main className={styles["article-detail"]}>
      <div className={styles["article-detail__container"]}>

        {/* Breadcrumb */}
        <nav
          className={styles["article-detail__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">صفحه اصلی</Link>

          <span aria-hidden="true">/</span>

          <Link href="/articles/">مجله پوشاتک</Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">
            {article.title}
          </span>
        </nav>

        {/* Article header */}
        <header className={styles["article-detail__header"]}>
          <span className={styles["article-detail__category"]}>
            {article.category}
          </span>

          <h1 className={styles["article-detail__title"]}>
            {article.title}
          </h1>

          <p className={styles["article-detail__excerpt"]}>
            {article.excerpt}
          </p>

          <div className={styles["article-detail__meta"]}>
            <span className={styles["article-detail__author"]}>
              نویسنده: {article.author}
            </span>

            <span aria-hidden="true">|</span>

            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>

            <span aria-hidden="true">|</span>

            <span>
              {article.readingTime.toLocaleString("fa-IR")} دقیقه مطالعه
            </span>
          </div>
        </header>

        {/* Featured image */}
        <figure className={styles["article-detail__cover"]}>
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1100px"
            className={styles["article-detail__cover-image"]}
          />
        </figure>

        {/* Article layout */}
        <div className={styles["article-detail__layout"]}>

          {/* Main content */}
          <article className={styles["article-detail__body"]}>
            <div className={styles["article-detail__intro"]}>
              {article.excerpt}
            </div>

            {article.content.map((section, index) => (
              <section
                key={index}
                id={`section-${index}`}
                className={styles["article-detail__section"]}
              >
                {section.heading && (
                  <h2 className={styles["article-detail__heading"]}>
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className={styles["article-detail__paragraph"]}
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className={styles["article-detail__back"]}>
              <Link href="/articles/">
                بازگشت به مجله پوشاتک
              </Link>
            </div>
          </article>

          {/* Table of contents */}
          {sections.length > 0 && (
            <aside className={styles["article-detail__sidebar"]}>
              <div className={styles["article-detail__toc"]}>
                <h2 className={styles["article-detail__toc-title"]}>
                  فهرست مطالب
                </h2>

                <nav aria-label="فهرست مطالب مقاله">
                  <ol>
                    {sections.map((section) => {
                      const index = article.content.indexOf(section);

                      return (
                        <li key={index}>
                          <a href={`#section-${index}`}>
                            {section.heading}
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </div>
            </aside>
          )}
        </div>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section
            className={styles["article-detail__related"]}
            aria-labelledby="related-articles-heading"
          >
            <div className={styles["article-detail__related-header"]}>
              <h2 id="related-articles-heading">
                مقالات مرتبط
              </h2>

              <Link href="/articles/">
                مشاهده همه مقالات
              </Link>
            </div>

            <div className={styles["article-detail__related-grid"]}>
              {relatedArticles.map((related) => (
                <article
                  key={related.id}
                  className={styles["related-card"]}
                >
                  <Link
                    href={`/articles/${related.slug}/`}
                    className={styles["related-card__link"]}
                  >
                    <div className={styles["related-card__image-wrapper"]}>
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        sizes="(max-width: 575px) 100vw, 33vw"
                        className={styles["related-card__image"]}
                      />
                    </div>

                    <div className={styles["related-card__content"]}>
                      <span className={styles["related-card__category"]}>
                        {related.category}
                      </span>

                      <h3 className={styles["related-card__title"]}>
                        {related.title}
                      </h3>

                      <span className={styles["related-card__more"]}>
                        مطالعه مقاله
                        <span aria-hidden="true">←</span>
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
