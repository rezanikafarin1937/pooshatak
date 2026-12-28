import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudience } from "@/services/products";

import styles from "./Girls.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids/girls";

export const metadata: Metadata = {
  title: "خرید پوشاک دخترانه | انواع لباس و پوشاک دخترانه | پوشاتک",
  description:
    "مشاهده و خرید انواع پوشاک دخترانه از فروشگاه پوشاتک. مدل‌های متنوع لباس و محصولات دخترانه را با طرح‌ها و رنگ‌های گوناگون بررسی و انتخاب کنید.",
  keywords: [
    "پوشاک دخترانه",
    "خرید پوشاک دخترانه",
    "لباس دخترانه",
    "خرید لباس دخترانه",
    "پوشاک کودک دختر",
    "لباس بچگانه دخترانه",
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
    title: "خرید پوشاک دخترانه | پوشاتک",
    description:
      "انواع پوشاک دخترانه را در فروشگاه پوشاتک مشاهده و انتخاب کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "پوشاک دخترانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید پوشاک دخترانه | پوشاتک",
    description: "مشاهده و خرید انواع پوشاک دخترانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function GirlsPage() {
  const products = await getProductsByAudience("girls");

  return (
    <main className={styles["girls-page"]}>
      <Container>
        <nav
          className={styles["girls-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <Link href="/category/kids">بچگانه</Link>
          <span>/</span>
          <span aria-current="page">پوشاک دخترانه</span>
        </nav>

        <header className={styles["girls-page__header"]}>
          <h1 className={styles["girls-page__title"]}>
            خرید پوشاک دخترانه
          </h1>

          <p className={styles["girls-page__description"]}>
            در این بخش می‌توانید انواع پوشاک دخترانه را مشاهده کنید.
            مدل‌های متنوع لباس و محصولات دخترانه را بررسی کنید و
            متناسب با سن، نیاز و سلیقه فرزندتان انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["girls-page__products"]}
          aria-labelledby="girls-products-title"
        >
          <div className={styles["girls-page__products-header"]}>
            <h2
              id="girls-products-title"
              className={styles["girls-page__products-title"]}
            >
              محصولات دخترانه
            </h2>

            <span className={styles["girls-page__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["girls-page__empty"]}>
              در حال حاضر محصولی در دسته پوشاک دخترانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
