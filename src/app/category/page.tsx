
import type { Metadata } from "next";
import Link from "next/link";

import { navigationItems } from "@/data/navigation";

import styles from "./Category.module.scss";

export const metadata: Metadata = {
  title: "دسته‌بندی محصولات | پوشاتک",
  description:
    "جدیدترین محصولات پوشاک زنانه، مردانه و بچگانه، کفش، کیف و اکسسوری را در دسته‌بندی‌های پوشاتک مشاهده کنید.",
  alternates: {
    canonical: "/category/",
  },
  openGraph: {
    title: "دسته‌بندی محصولات | پوشاتک",
    description:
      "محصولات پوشاتک را در دسته‌بندی‌های متنوع زنانه، مردانه، بچگانه و اکسسوری مشاهده کنید.",
    url: "/category/",
    type: "website",
  },
};

export default function CategoryPage() {
  return (
    <main className={styles["category-page"]}>
      <div className={styles["category-page__container"]}>
        <header className={styles["category-page__header"]}>
          <nav
            className={styles["category-page__breadcrumb"]}
            aria-label="مسیر صفحه"
          >
            <Link href="/">خانه</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">دسته‌بندی محصولات</span>
          </nav>

          <span className={styles["category-page__eyebrow"]}>
            دنیای پوشاک پوشاتک
          </span>

          <h1 className={styles["category-page__title"]}>
            دسته‌بندی محصولات
          </h1>

          <p className={styles["category-page__description"]}>
            محصولات مورد نظرت را از میان دسته‌بندی‌های متنوع پوشاتک
            انتخاب کن و به‌راحتی به مجموعه مورد علاقه‌ات دسترسی داشته باش.
          </p>
        </header>

        <section
          className={styles["category-page__grid"]}
          aria-label="دسته‌بندی‌های محصولات"
        >
          {navigationItems.map((category) => (
            <article
              key={category.id}
              className={styles["category-card"]}
            >
              <div className={styles["category-card__header"]}>
                <h2 className={styles["category-card__title"]}>
                  <Link href={category.href}>
                    {category.title}
                  </Link>
                </h2>

                <Link
                  href={category.href}
                  className={styles["category-card__view-all"]}
                  aria-label={`مشاهده محصولات ${category.title}`}
                >
                  مشاهده
                  <span aria-hidden="true">←</span>
                </Link>
              </div>

              {category.children?.length ? (
                <ul className={styles["category-card__list"]}>
                  {category.children.map((child) => (
                    <li
                      key={child.id}
                      className={styles["category-card__item"]}
                    >
                      <Link
                        href={child.href}
                        className={styles["category-card__link"]}
                      >
                        <span>{child.title}</span>
                        <span aria-hidden="true">←</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles["category-card__description"]}>
                  مشاهده محصولات دسته {category.title}
                </p>
              )}
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
