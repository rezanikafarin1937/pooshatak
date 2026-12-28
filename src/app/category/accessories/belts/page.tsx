import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import styles from "./Belts.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/accessories/belts";

export const metadata: Metadata = {
  title: "خرید کمربند | انواع کمربند زنانه و مردانه | پوشاتک",
  description:
    "خرید انواع کمربند زنانه و مردانه با طرح‌ها و مدل‌های متنوع از فروشگاه پوشاتک. مشاهده محصولات و انتخاب کمربند مناسب استایل شما.",
  keywords: [
    "خرید کمربند",
    "کمربند زنانه",
    "کمربند مردانه",
    "انواع کمربند",
    "کمربند چرمی",
    "کمربند اسپرت",
    "خرید آنلاین کمربند",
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
    title: "خرید کمربند | انواع کمربند زنانه و مردانه | پوشاتک",
    description:
      "مشاهده و خرید انواع کمربند زنانه و مردانه از فروشگاه اینترنتی پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید انواع کمربند از پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید کمربند | پوشاتک",
    description:
      "انواع کمربند زنانه و مردانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function BeltsPage() {
  const allProducts = await getAllProducts();

  const products = allProducts.filter((product) =>
    product.title.includes("کمربند"),
  );

  return (
    <main className={styles["belts-page"]}>
      <Container>
        <nav className={styles["belts-page__breadcrumb"]} aria-label="مسیر صفحه">
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/accessories">اکسسوری</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">کمربند</span>
        </nav>

        <header className={styles["belts-page__header"]}>
          <h1 className={styles["belts-page__title"]}>
            خرید انواع کمربند
          </h1>

          <p className={styles["belts-page__description"]}>
            در این بخش می‌توانید انواع کمربند را برای تکمیل استایل روزمره،
            رسمی و اسپرت مشاهده کنید. مدل‌های مختلف کمربند را بررسی کنید
            و متناسب با سلیقه و نیاز خود انتخاب کنید.
          </p>

          <Link
            href="/category/accessories"
            className={styles["belts-page__back-link"]}
          >
            مشاهده همه اکسسوری‌ها
          </Link>
        </header>

        <section
          className={styles["belts-page__products"]}
          aria-labelledby="belts-products-title"
        >
          <div className={styles["belts-page__products-header"]}>
            <h2
              id="belts-products-title"
              className={styles["belts-page__products-title"]}
            >
              محصولات کمربند
            </h2>

            <span className={styles["belts-page__products-count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["belts-page__empty"]}>
              در حال حاضر محصولی در دسته کمربند ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
