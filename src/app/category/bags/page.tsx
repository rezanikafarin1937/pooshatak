import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Bags.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/bags";

export const metadata: Metadata = {
  title: "خرید کیف | انواع کیف زنانه، مردانه و بچگانه | پوشاتک",
  description:
    "خرید انواع کیف زنانه، مردانه و بچگانه از فروشگاه پوشاتک. مدل‌های متنوع کیف را بررسی کنید و متناسب با نیاز و سلیقه خود انتخاب کنید.",
  keywords: [
    "خرید کیف",
    "کیف",
    "فروشگاه کیف",
    "کیف زنانه",
    "کیف مردانه",
    "کیف بچگانه",
    "خرید کیف اینترنتی",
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
    title: "خرید انواع کیف زنانه، مردانه و بچگانه | پوشاتک",
    description:
      "انواع کیف زنانه، مردانه و بچگانه را در فروشگاه پوشاتک مشاهده و انتخاب کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "انواع کیف فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید انواع کیف | پوشاتک",
    description:
      "مشاهده و خرید کیف زنانه، مردانه و بچگانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function BagsPage() {
  const [womenProducts, menProducts, kidsProducts] = await Promise.all([
    getProductsByAudienceAndCategory("women", "bags"),
    getProductsByAudienceAndCategory("men", "bags"),
    getProductsByAudienceAndCategory("kids", "bags"),
  ]);

  const products = [
    ...womenProducts,
    ...menProducts,
    ...kidsProducts,
  ];

  return (
    <main className={styles["bags-page"]}>
      <Container>
        <nav
          className={styles["bags-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <span aria-current="page">کیف</span>
        </nav>

        <header className={styles["bags-page__header"]}>
          <h1 className={styles["bags-page__title"]}>
            خرید انواع کیف
          </h1>

          <p className={styles["bags-page__description"]}>
            در این بخش می‌توانید انواع کیف زنانه، مردانه و بچگانه
            را مشاهده کنید. مدل‌های متنوع کیف را بررسی کنید و
            متناسب با نیاز، کاربرد و سلیقه خود انتخاب کنید.
          </p>

          <nav
            className={styles["bags-page__categories"]}
            aria-label="دسته‌بندی کیف‌ها"
          >
            <Link href="/category/women/bags">
              کیف زنانه
            </Link>

            <Link href="/category/men/bags">
              کیف مردانه
            </Link>

            <Link href="/category/kids/bags">
              کیف بچگانه
            </Link>
          </nav>
        </header>

        <section
          className={styles["bags-page__products"]}
          aria-labelledby="bags-products-title"
        >
          <div className={styles["bags-page__products-header"]}>
            <h2
              id="bags-products-title"
              className={styles["bags-page__products-title"]}
            >
              محصولات کیف
            </h2>

            <span className={styles["bags-page__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["bags-page__empty"]}>
              در حال حاضر محصولی در دسته کیف ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
