
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudience } from "@/services/products";

import styles from "./Women.module.scss";

const pageTitle = "خرید محصولات زنانه | پوشاک و کفش زنانه | پوشاتک";

const pageDescription =
  "در فروشگاه پوشاتک انواع محصولات زنانه شامل لباس، کفش، کیف و اکسسوری را مشاهده کنید. مدل‌ها و قیمت محصولات را بررسی و انتخاب کنید.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,

  keywords: [
    "خرید محصولات زنانه",
    "پوشاک زنانه",
    "لباس زنانه",
    "کفش زنانه",
    "کیف زنانه",
    "اکسسوری زنانه",
    "خرید پوشاک زنانه",
    "پوشاتک",
  ],

  alternates: {
    canonical: "/category/women",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/category/women",
    siteName: "پوشاتک",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "محصولات زنانه فروشگاه پوشاتک",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/og-image.jpg"],
  },
};

const womenCategories = [
  {
    id: "clothing",
    title: "لباس زنانه",
    description: "انواع پوشاک زنانه",
    href: "/category/women/clothing",
  },
  {
    id: "shoes",
    title: "کفش زنانه",
    description: "مدل‌های متنوع کفش زنانه",
    href: "/category/women/shoes",
  },
  {
    id: "bags",
    title: "کیف زنانه",
    description: "انواع کیف زنانه",
    href: "/category/women/bags",
  },
  {
    id: "accessories",
    title: "اکسسوری زنانه",
    description: "لوازم و اکسسوری زنانه",
    href: "/category/women/accessories",
  },
];

export default async function WomenCategoryPage() {
  const products = await getProductsByAudience("women");

  return (
    <main className={styles["women-page"]}>
      <Container>
        <nav
          className={styles["women-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category">دسته‌بندی محصولات</Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">زنانه</span>
        </nav>

        <header className={styles["women-page__header"]}>
          <h1 className={styles["women-page__title"]}>
            محصولات زنانه
          </h1>

          <p className={styles["women-page__description"]}>
            در بخش محصولات زنانه پوشاتک می‌توانید مجموعه‌ای از
            پوشاک، کفش، کیف و اکسسوری را مشاهده کنید. دسته‌بندی
            موردنظر خود را انتخاب کنید یا محصولات زنانه را در
            ادامه صفحه بررسی کنید.
          </p>
        </header>

        <section
          className={styles["women-page__categories"]}
          aria-labelledby="women-categories-title"
        >
          <div className={styles["women-page__section-header"]}>
            <h2
              id="women-categories-title"
              className={styles["women-page__section-title"]}
            >
              دسته‌بندی محصولات زنانه
            </h2>
          </div>

          <div className={styles["women-page__category-grid"]}>
            {womenCategories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className={styles["women-page__category-card"]}
              >
                <h3 className={styles["women-page__category-title"]}>
                  {category.title}
                </h3>

                <p className={styles["women-page__category-description"]}>
                  {category.description}
                </p>

                <span className={styles["women-page__category-link"]}>
                  مشاهده محصولات
                  <span aria-hidden="true">←</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section
          className={styles["women-page__products"]}
          aria-labelledby="women-products-title"
        >
          <div className={styles["women-page__section-header"]}>
            <h2
              id="women-products-title"
              className={styles["women-page__section-title"]}
            >
              تمام محصولات زنانه
            </h2>

            <span className={styles["women-page__count"]}>
              {new Intl.NumberFormat("fa-IR").format(products.length)}
              {" "}محصول
            </span>
          </div>

          {products.length > 0 ? (
            <div className={styles["women-page__product-list"]}>
              <ProductsInfiniteList
                products={products}
                limit={10}
              />
            </div>
          ) : (
            <p className={styles["women-page__empty"]}>
              در حال حاضر محصولی در دسته‌بندی زنانه موجود نیست.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
