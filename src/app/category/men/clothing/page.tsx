
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Clothing.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/men/clothing";

export const metadata: Metadata = {
  title: "خرید لباس مردانه | انواع پوشاک مردانه با قیمت مناسب | پوشاتک",
  description:
    "خرید انواع لباس مردانه شامل تیشرت، پیراهن، شلوار، سویشرت و پوشاک روزمره با قیمت مناسب از فروشگاه اینترنتی پوشاتک.",
  keywords: [
    "خرید لباس مردانه",
    "پوشاک مردانه",
    "تیشرت مردانه",
    "پیراهن مردانه",
    "شلوار مردانه",
    "سویشرت مردانه",
    "لباس اسپرت مردانه",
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
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: PAGE_URL,
    siteName: "پوشاتک",
    title: "خرید لباس مردانه | فروشگاه پوشاتک",
    description:
      "انواع لباس مردانه را با قیمت مناسب در فروشگاه اینترنتی پوشاتک مشاهده و خریداری کنید.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "لباس مردانه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید لباس مردانه | پوشاتک",
    description:
      "مشاهده و خرید انواع لباس مردانه از فروشگاه اینترنتی پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function MenClothingPage() {
  const products = await getProductsByAudienceAndCategory(
    "men",
    "clothing",
  );

  return (
    <main className={styles["men-clothing"]}>
      <Container>
        <nav
          className={styles["men-clothing__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/men">مردانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">لباس مردانه</span>
        </nav>

        <header className={styles["men-clothing__header"]}>
          <h1 className={styles["men-clothing__title"]}>
            خرید لباس مردانه
          </h1>

          <p className={styles["men-clothing__description"]}>
            در این بخش می‌توانید انواع لباس مردانه شامل تیشرت، پیراهن،
            شلوار، سویشرت و پوشاک روزمره را مشاهده کنید و متناسب با
            سلیقه و نیاز خود انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["men-clothing__products"]}
          aria-labelledby="men-clothing-products-title"
        >
          <div className={styles["men-clothing__products-header"]}>
            <h2
              id="men-clothing-products-title"
              className={styles["men-clothing__products-title"]}
            >
              محصولات لباس مردانه
            </h2>

            <span className={styles["men-clothing__products-count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["men-clothing__empty"]}>
              در حال حاضر محصولی در دسته لباس مردانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
