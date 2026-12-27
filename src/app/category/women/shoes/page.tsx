
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Shoes.module.scss";

const PAGE_URL = "/category/women/shoes";

export const metadata: Metadata = {
  title: "خرید کفش زنانه | انواع کفش زنانه با قیمت مناسب | پوشاتک",

  description:
    "مشاهده و خرید انواع کفش زنانه در فروشگاه پوشاتک؛ بررسی مدل‌ها، رنگ‌ها و قیمت کفش‌های زنانه و انتخاب محصول مناسب.",

  keywords: [
    "خرید کفش زنانه",
    "قیمت کفش زنانه",
    "کفش زنانه",
    "انواع کفش زنانه",
    "کفش زنانه شیک",
    "فروشگاه کفش زنانه",
    "پوشاتک",
  ],

  alternates: {
    canonical: PAGE_URL,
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
    title: "خرید کفش زنانه | پوشاتک",
    description:
      "انواع کفش زنانه را در فروشگاه پوشاتک مشاهده و بررسی کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید کفش زنانه از فروشگاه پوشاتک",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "خرید کفش زنانه | پوشاتک",
    description:
      "مشاهده و خرید انواع کفش زنانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function WomenShoesPage() {
  const products = await getProductsByAudienceAndCategory(
    "women",
    "shoes",
  );

  return (
    <main className={styles["women-shoes"]}>
      <Container>
        <div className={styles["women-shoes__breadcrumb"]}>
          <Link href="/">خانه</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category">دسته‌بندی محصولات</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category/women">زنانه</Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">کفش زنانه</span>
        </div>

        <header className={styles["women-shoes__header"]}>
          <h1 className={styles["women-shoes__title"]}>
            کفش زنانه
          </h1>

          <p className={styles["women-shoes__description"]}>
            در این بخش می‌توانید انواع کفش زنانه را مشاهده کنید.
            مدل‌ها، رنگ‌ها و قیمت محصولات را بررسی کنید و کفش
            مناسب سلیقه خود را انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["women-shoes__products"]}
          aria-labelledby="women-shoes-products-title"
        >
          <div className={styles["women-shoes__products-header"]}>
            <h2
              id="women-shoes-products-title"
              className={styles["women-shoes__products-title"]}
            >
              محصولات کفش زنانه
            </h2>

            <span className={styles["women-shoes__count"]}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList
              products={products}
              limit={10}
            />
          ) : (
            <p className={styles["women-shoes__empty"]}>
              در حال حاضر محصولی در این دسته‌بندی موجود نیست.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
