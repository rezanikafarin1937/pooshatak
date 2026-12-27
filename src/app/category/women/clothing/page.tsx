
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Clothing.module.scss";

const PAGE_URL = "/category/women/clothing";

export const metadata: Metadata = {
  title: "خرید لباس زنانه | انواع پوشاک زنانه با قیمت مناسب | پوشاتک",

  description:
    "مشاهده و خرید انواع لباس زنانه در فروشگاه پوشاتک؛ بررسی مدل‌ها، رنگ‌ها و قیمت پوشاک زنانه و انتخاب لباس مناسب برای سلیقه و نیاز شما.",

  keywords: [
    "خرید لباس زنانه",
    "قیمت لباس زنانه",
    "پوشاک زنانه",
    "انواع لباس زنانه",
    "لباس زنانه شیک",
    "لباس زنانه جدید",
    "فروشگاه لباس زنانه",
    "خرید پوشاک زنانه",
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
    title: "خرید لباس زنانه | پوشاتک",
    description:
      "انواع لباس و پوشاک زنانه را در فروشگاه پوشاتک مشاهده و بررسی کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید لباس زنانه از فروشگاه پوشاتک",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "خرید لباس زنانه | پوشاتک",
    description:
      "مشاهده و خرید انواع پوشاک زنانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function WomenClothingPage() {
  const products = await getProductsByAudienceAndCategory(
    "women",
    "clothing",
  );

  return (
    <main className={styles["women-clothing"]}>
      <Container>
        <div className={styles["women-clothing__breadcrumb"]}>
          <Link href="/">خانه</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category">دسته‌بندی محصولات</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category/women">زنانه</Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">لباس زنانه</span>
        </div>

        <header className={styles["women-clothing__header"]}>
          <h1 className={styles["women-clothing__title"]}>
            لباس زنانه
          </h1>

          <p className={styles["women-clothing__description"]}>
            در این بخش می‌توانید انواع لباس زنانه را مشاهده کنید.
            مدل‌ها، رنگ‌ها و قیمت محصولات را بررسی کنید و پوشاک
            مناسب سلیقه و نیاز خود را انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["women-clothing__products"]}
          aria-labelledby="women-clothing-products-title"
        >
          <div className={styles["women-clothing__products-header"]}>
            <h2
              id="women-clothing-products-title"
              className={styles["women-clothing__products-title"]}
            >
              محصولات لباس زنانه
            </h2>

            <span className={styles["women-clothing__count"]}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList
              products={products}
              limit={10}
            />
          ) : (
            <p className={styles["women-clothing__empty"]}>
              در حال حاضر محصولی در این دسته‌بندی موجود نیست.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
