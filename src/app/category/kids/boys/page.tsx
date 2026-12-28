import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudience } from "@/services/products";

import styles from "./Boys.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids/boys";

export const metadata: Metadata = {
  title: "خرید پوشاک پسرانه | انواع لباس و پوشاک پسرانه | پوشاتک",
  description:
    "مشاهده و خرید انواع پوشاک پسرانه از فروشگاه پوشاتک. انتخاب لباس و محصولات متنوع پسرانه با طرح‌ها و مدل‌های گوناگون.",
  keywords: [
    "پوشاک پسرانه",
    "خرید پوشاک پسرانه",
    "لباس پسرانه",
    "خرید لباس پسرانه",
    "پوشاک کودک پسر",
    "لباس بچگانه پسرانه",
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
    title: "خرید پوشاک پسرانه | پوشاتک",
    description:
      "انواع پوشاک پسرانه را در فروشگاه پوشاتک مشاهده و انتخاب کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "پوشاک پسرانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید پوشاک پسرانه | پوشاتک",
    description: "مشاهده و خرید انواع پوشاک پسرانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function BoysPage() {
  const products = await getProductsByAudience("boys");

  return (
    <main className={styles["boys-page"]}>
      <Container>
        <nav
          className={styles["boys-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <Link href="/category/kids">بچگانه</Link>
          <span>/</span>
          <span aria-current="page">پوشاک پسرانه</span>
        </nav>

        <header className={styles["boys-page__header"]}>
          <h1 className={styles["boys-page__title"]}>
            خرید پوشاک پسرانه
          </h1>

          <p className={styles["boys-page__description"]}>
            در این بخش می‌توانید انواع پوشاک پسرانه را مشاهده کنید.
            مدل‌های متنوع لباس و محصولات پسرانه را بررسی کنید و
            متناسب با سن، نیاز و سلیقه فرزندتان انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["boys-page__products"]}
          aria-labelledby="boys-products-title"
        >
          <div className={styles["boys-page__products-header"]}>
            <h2
              id="boys-products-title"
              className={styles["boys-page__products-title"]}
            >
              محصولات پسرانه
            </h2>

            <span className={styles["boys-page__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["boys-page__empty"]}>
              در حال حاضر محصولی در دسته پوشاک پسرانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
