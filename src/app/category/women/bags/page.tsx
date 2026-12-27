
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Bags.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/women/bags";

export const metadata: Metadata = {
  title: "خرید کیف زنانه | انواع کیف دستی، دوشی و مجلسی | پوشاتک",
  description:
    "خرید انواع کیف زنانه با مدل‌های متنوع و قیمت مناسب از فروشگاه پوشاتک. مشاهده کیف دستی، کیف دوشی، کیف مجلسی و مدل‌های روز کیف زنانه.",
  keywords: [
    "خرید کیف زنانه",
    "قیمت کیف زنانه",
    "کیف دستی زنانه",
    "کیف دوشی زنانه",
    "کیف مجلسی زنانه",
    "انواع کیف زنانه",
    "خرید اینترنتی کیف زنانه",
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
    title: "خرید کیف زنانه | فروشگاه پوشاتک",
    description:
      "مشاهده و خرید انواع کیف زنانه با مدل‌های متنوع و قیمت مناسب.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید کیف زنانه از فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید کیف زنانه | پوشاتک",
    description:
      "انواع کیف زنانه با مدل‌های متنوع و قیمت مناسب در فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function WomenBagsPage() {
  const products = await getProductsByAudienceAndCategory(
    "women",
    "bags",
  );

  return (
    <main className={styles["women-bags"]}>
      <Container>
        <nav
          className={styles["women-bags__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/women">زنانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">کیف زنانه</span>
        </nav>

        <header className={styles["women-bags__header"]}>
          <h1 className={styles["women-bags__title"]}>
            خرید کیف زنانه
          </h1>

          <p className={styles["women-bags__description"]}>
            در این بخش می‌توانید انواع کیف زنانه را با مدل‌ها و
            طرح‌های متنوع مشاهده کنید و متناسب با سلیقه و نیاز خود
            انتخاب مناسبی داشته باشید.
          </p>
        </header>

        <section
          className={styles["women-bags__products"]}
          aria-labelledby="women-bags-products-title"
        >
          <div className={styles["women-bags__products-header"]}>
            <h2
              id="women-bags-products-title"
              className={styles["women-bags__products-title"]}
            >
              محصولات کیف زنانه
            </h2>

            <span className={styles["women-bags__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["women-bags__empty"]}>
              در حال حاضر محصولی در این دسته‌بندی موجود نیست.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
