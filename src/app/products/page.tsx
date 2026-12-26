
import type { Metadata } from "next";

import { getAllProducts } from "@/services/products";

import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import Container from "@/components/common/Container/Container";

import styles from "./ProductsPage.module.scss";

const pageTitle = "تمام محصولات فروشگاه پوشاتک";

const pageDescription =
  "مشاهده و بررسی محصولات فروشگاه پوشاتک؛ مجموعه‌ای از پوشاک، کفش، کیف و اکسسوری با امکان مشاهده مشخصات و جزئیات هر محصول.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,

  alternates: {
    canonical: "/products",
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
    url: "/products",
    siteName: "پوشاتک",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "محصولات فروشگاه پوشاتک",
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

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <main className={styles["products-page"]}>
      <Container>
        <section
          className={styles["products-page__section"]}
          aria-labelledby="products-title"
        >
          <header className={styles["products-page__header"]}>
            <div className={styles["products-page__intro"]}>
              <span className={styles["products-page__eyebrow"]}>
                COLLECTION / پوشاتک
              </span>

              <h1
                id="products-title"
                className={styles["products-page__title"]}
              >
                دنیای محصولات <span>پوشاتک</span>
              </h1>

              <p className={styles["products-page__description"]}>
                {pageDescription}
              </p>
            </div>

            <div
              className={styles["products-page__count"]}
              aria-label={`تعداد ${products.length} محصول`}
            >
              <span className={styles["products-page__count-number"]}>
                {new Intl.NumberFormat("fa-IR").format(products.length)}
              </span>

              <span className={styles["products-page__count-label"]}>
                محصول برای انتخاب
              </span>
            </div>
          </header>

          <div className={styles["products-page__divider"]}>
            <span />
          </div>

          <div className={styles["products-page__content"]}>
            <ProductsInfiniteList
              products={products}
              limit={10}
            />
          </div>
        </section>
      </Container>
    </main>
  );
}
