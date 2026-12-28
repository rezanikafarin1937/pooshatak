import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Bags.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids/bags";

export const metadata: Metadata = {
  title: "خرید کیف بچگانه | انواع کیف کودک با قیمت مناسب | پوشاتک",
  description:
    "خرید انواع کیف بچگانه با طرح‌ها و مدل‌های متنوع از فروشگاه پوشاتک. مشاهده و انتخاب کیف مناسب کودکان با قیمت مناسب.",
  keywords: [
    "کیف بچگانه",
    "خرید کیف بچگانه",
    "کیف کودک",
    "کیف دخترانه بچگانه",
    "کیف پسرانه بچگانه",
    "خرید کیف کودک",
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
    title: "خرید کیف بچگانه | پوشاتک",
    description:
      "مشاهده و خرید انواع کیف بچگانه با طرح‌ها و مدل‌های متنوع از فروشگاه پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "کیف بچگانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید کیف بچگانه | پوشاتک",
    description: "خرید انواع کیف کودک از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function KidsBagsPage() {
  const products = await getProductsByAudienceAndCategory(
    "kids",
    "bags",
  );

  return (
    <main className={styles["kids-bags"]}>
      <Container>
        <nav
          className={styles["kids-bags__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <Link href="/category/kids">بچگانه</Link>
          <span>/</span>
          <span aria-current="page">کیف بچگانه</span>
        </nav>

        <header className={styles["kids-bags__header"]}>
          <h1 className={styles["kids-bags__title"]}>
            خرید کیف بچگانه
          </h1>

          <p className={styles["kids-bags__description"]}>
            در این بخش می‌توانید انواع کیف بچگانه را مشاهده کنید.
            مدل‌های متنوع کیف کودک را بررسی کنید و متناسب با نیاز و
            سلیقه فرزندتان انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["kids-bags__products"]}
          aria-labelledby="kids-bags-products-title"
        >
          <div className={styles["kids-bags__products-header"]}>
            <h2
              id="kids-bags-products-title"
              className={styles["kids-bags__products-title"]}
            >
              محصولات کیف بچگانه
            </h2>

            <span className={styles["kids-bags__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["kids-bags__empty"]}>
              در حال حاضر محصولی در دسته کیف بچگانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
