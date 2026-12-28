import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Accessories.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids/accessories";

export const metadata: Metadata = {
  title: "خرید اکسسوری بچگانه | انواع اکسسوری کودک | پوشاتک",
  description:
    "خرید انواع اکسسوری بچگانه با طرح‌ها و مدل‌های متنوع از فروشگاه پوشاتک. مشاهده و انتخاب اکسسوری مناسب کودکان با قیمت مناسب.",
  keywords: [
    "اکسسوری بچگانه",
    "خرید اکسسوری بچگانه",
    "اکسسوری کودک",
    "اکسسوری دخترانه بچگانه",
    "اکسسوری پسرانه بچگانه",
    "لوازم تزئینی کودک",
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
    title: "خرید اکسسوری بچگانه | پوشاتک",
    description:
      "مشاهده و خرید انواع اکسسوری بچگانه با طرح‌ها و مدل‌های متنوع از فروشگاه پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "اکسسوری بچگانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید اکسسوری بچگانه | پوشاتک",
    description: "خرید انواع اکسسوری کودک از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function KidsAccessoriesPage() {
  const products = await getProductsByAudienceAndCategory(
    "kids",
    "accessories",
  );

  return (
    <main className={styles["kids-accessories"]}>
      <Container>
        <nav
          className={styles["kids-accessories__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <Link href="/category/kids">بچگانه</Link>
          <span>/</span>
          <span aria-current="page">اکسسوری بچگانه</span>
        </nav>

        <header className={styles["kids-accessories__header"]}>
          <h1 className={styles["kids-accessories__title"]}>
            خرید اکسسوری بچگانه
          </h1>

          <p className={styles["kids-accessories__description"]}>
            در این بخش می‌توانید انواع اکسسوری بچگانه را مشاهده کنید.
            مدل‌های متنوع اکسسوری کودک را بررسی کنید و متناسب با
            نیاز و سلیقه فرزندتان انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["kids-accessories__products"]}
          aria-labelledby="kids-accessories-products-title"
        >
          <div className={styles["kids-accessories__products-header"]}>
            <h2
              id="kids-accessories-products-title"
              className={styles["kids-accessories__products-title"]}
            >
              محصولات اکسسوری بچگانه
            </h2>

            <span className={styles["kids-accessories__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["kids-accessories__empty"]}>
              در حال حاضر محصولی در دسته اکسسوری بچگانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}