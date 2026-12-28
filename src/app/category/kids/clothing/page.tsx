import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Clothing.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids/clothing";

export const metadata: Metadata = {
  title: "خرید لباس بچگانه | انواع لباس کودک با قیمت مناسب | پوشاتک",
  description:
    "خرید انواع لباس بچگانه شامل لباس پسرانه و دخترانه از فروشگاه پوشاتک. مشاهده مدل‌های متنوع پوشاک کودک با قیمت مناسب.",
  keywords: [
    "خرید لباس بچگانه",
    "لباس کودک",
    "پوشاک بچگانه",
    "لباس پسرانه",
    "لباس دخترانه",
    "خرید لباس کودک",
    "قیمت لباس بچگانه",
    "پوشاتک",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: PAGE_URL,
    siteName: "پوشاتک",
    title: "خرید لباس بچگانه | پوشاک کودک | پوشاتک",
    description:
      "انواع لباس بچگانه و پوشاک کودک را با قیمت مناسب در فروشگاه پوشاتک مشاهده کنید.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "لباس بچگانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید لباس بچگانه | پوشاتک",
    description:
      "مشاهده و خرید انواع لباس بچگانه و پوشاک کودک از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function KidsClothingPage() {
  const products = await getProductsByAudienceAndCategory(
    "kids",
    "clothing",
  );

  return (
    <main className={styles["kids-clothing"]}>
      <Container>
        <nav
          className={styles["kids-clothing__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/kids">بچگانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">لباس بچگانه</span>
        </nav>

        <header className={styles["kids-clothing__header"]}>
          <h1 className={styles["kids-clothing__title"]}>
            خرید لباس بچگانه
          </h1>

          <p className={styles["kids-clothing__description"]}>
            در این بخش می‌توانید انواع لباس بچگانه را برای کودکان در
            مدل‌ها و طرح‌های متنوع مشاهده کنید. پوشاک مناسب کودک را
            متناسب با سلیقه و نیاز خود انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["kids-clothing__products"]}
          aria-labelledby="kids-clothing-products-title"
        >
          <div className={styles["kids-clothing__products-header"]}>
            <h2
              id="kids-clothing-products-title"
              className={styles["kids-clothing__products-title"]}
            >
              محصولات لباس بچگانه
            </h2>

            <span className={styles["kids-clothing__products-count"]}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["kids-clothing__empty"]}>
              در حال حاضر محصولی در دسته لباس بچگانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
