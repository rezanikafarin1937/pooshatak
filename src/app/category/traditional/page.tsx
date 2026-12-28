import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import styles from "./Traditional.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/traditional";

export const metadata: Metadata = {
  title: "خرید لباس محلی و سنتی | انواع پوشاک سنتی | پوشاتک",
  description:
    "خرید انواع لباس محلی و سنتی با طرح‌ها و مدل‌های متنوع از فروشگاه پوشاتک. لباس‌های سنتی و طرح‌دار را مشاهده و انتخاب کنید.",
  keywords: [
    "لباس محلی",
    "خرید لباس محلی",
    "لباس سنتی",
    "خرید لباس سنتی",
    "پوشاک محلی",
    "لباس سنتی زنانه",
    "لباس هندی",
    "پیراهن سنتی",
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
    title: "خرید لباس محلی و سنتی | پوشاتک",
    description:
      "انواع لباس محلی و سنتی را در فروشگاه پوشاتک مشاهده و انتخاب کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "لباس محلی و سنتی فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید لباس محلی و سنتی | پوشاتک",
    description:
      "مشاهده و خرید انواع لباس محلی و سنتی از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function TraditionalPage() {
  const allProducts = await getAllProducts();

  const products = allProducts.filter((product) =>
    product.usage
      .split("، ")
      .includes("traditional"),
  );

  return (
    <main className={styles["traditional-page"]}>
      <Container>
        <nav
          className={styles["traditional-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <span aria-current="page">لباس محلی و سنتی</span>
        </nav>

        <header className={styles["traditional-page__header"]}>
          <h1 className={styles["traditional-page__title"]}>
            خرید لباس محلی و سنتی
          </h1>

          <p className={styles["traditional-page__description"]}>
            در این بخش می‌توانید انواع لباس‌های محلی و سنتی را
            مشاهده کنید. مدل‌های متنوع با طرح‌ها و نقش‌های سنتی
            را بررسی کنید و متناسب با سلیقه خود انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["traditional-page__products"]}
          aria-labelledby="traditional-products-title"
        >
          <div className={styles["traditional-page__products-header"]}>
            <h2
              id="traditional-products-title"
              className={styles["traditional-page__products-title"]}
            >
              محصولات لباس محلی و سنتی
            </h2>

            <span className={styles["traditional-page__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["traditional-page__empty"]}>
              در حال حاضر محصولی در دسته لباس محلی و سنتی ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
