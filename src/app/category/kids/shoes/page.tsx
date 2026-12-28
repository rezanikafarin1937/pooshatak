import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Shoes.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids/shoes";

export const metadata: Metadata = {
  title: "خرید کفش بچگانه | انواع کفش کودک با قیمت مناسب | پوشاتک",
  description:
    "خرید انواع کفش بچگانه در مدل‌های متنوع از فروشگاه پوشاتک. مشاهده کفش‌های مناسب کودکان با قیمت مناسب.",
  keywords: [
    "خرید کفش بچگانه",
    "کفش کودک",
    "کفش پسرانه بچگانه",
    "کفش دخترانه بچگانه",
    "کفش مناسب کودک",
    "قیمت کفش بچگانه",
    "خرید کفش کودک",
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
    title: "خرید کفش بچگانه | پوشاتک",
    description:
      "انواع کفش بچگانه و کفش کودک را در فروشگاه پوشاتک مشاهده کنید.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "کفش بچگانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید کفش بچگانه | پوشاتک",
    description:
      "مشاهده و خرید انواع کفش بچگانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function KidsShoesPage() {
  const products = await getProductsByAudienceAndCategory(
    "kids",
    "shoes",
  );

  return (
    <main className={styles["kids-shoes"]}>
      <Container>
        <nav
          className={styles["kids-shoes__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/kids">بچگانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">کفش بچگانه</span>
        </nav>

        <header className={styles["kids-shoes__header"]}>
          <h1 className={styles["kids-shoes__title"]}>
            خرید کفش بچگانه
          </h1>

          <p className={styles["kids-shoes__description"]}>
            در این بخش می‌توانید انواع کفش بچگانه را در مدل‌ها و طرح‌های
            متنوع مشاهده کنید. کفش مناسب کودک خود را با توجه به نیاز و
            سلیقه‌تان انتخاب کنید.
          </p>
        </header>

        <section
          className={styles["kids-shoes__products"]}
          aria-labelledby="kids-shoes-products-title"
        >
          <div className={styles["kids-shoes__products-header"]}>
            <h2
              id="kids-shoes-products-title"
              className={styles["kids-shoes__products-title"]}
            >
              محصولات کفش بچگانه
            </h2>

            <span className={styles["kids-shoes__products-count"]}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["kids-shoes__empty"]}>
              در حال حاضر محصولی در دسته کفش بچگانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
