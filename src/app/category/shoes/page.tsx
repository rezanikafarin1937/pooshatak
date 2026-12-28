import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Shoes.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/shoes";

export const metadata: Metadata = {
  title: "خرید کفش | انواع کفش زنانه، مردانه و بچگانه | پوشاتک",
  description:
    "خرید انواع کفش زنانه، مردانه و بچگانه از فروشگاه پوشاتک. مدل‌های متنوع کفش را بررسی کنید و متناسب با نیاز و سلیقه خود انتخاب کنید.",
  keywords: [
    "خرید کفش",
    "کفش",
    "فروشگاه کفش",
    "کفش زنانه",
    "کفش مردانه",
    "کفش بچگانه",
    "خرید کفش اینترنتی",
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
    title: "خرید انواع کفش زنانه، مردانه و بچگانه | پوشاتک",
    description:
      "انواع کفش زنانه، مردانه و بچگانه را در فروشگاه پوشاتک مشاهده و انتخاب کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "انواع کفش فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید انواع کفش | پوشاتک",
    description:
      "مشاهده و خرید کفش زنانه، مردانه و بچگانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function ShoesPage() {
  const [womenProducts, menProducts, kidsProducts] = await Promise.all([
    getProductsByAudienceAndCategory("women", "shoes"),
    getProductsByAudienceAndCategory("men", "shoes"),
    getProductsByAudienceAndCategory("kids", "shoes"),
  ]);

  const products = [
    ...womenProducts,
    ...menProducts,
    ...kidsProducts,
  ];

  return (
    <main className={styles["shoes-page"]}>
      <Container>
        <nav
          className={styles["shoes-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <span aria-current="page">کفش</span>
        </nav>

        <header className={styles["shoes-page__header"]}>
          <h1 className={styles["shoes-page__title"]}>
            خرید انواع کفش
          </h1>

          <p className={styles["shoes-page__description"]}>
            در این بخش می‌توانید انواع کفش زنانه، مردانه و بچگانه
            را مشاهده کنید. مدل‌های متنوع کفش را بررسی کنید و
            متناسب با نیاز، راحتی و سلیقه خود انتخاب کنید.
          </p>

          <nav
            className={styles["shoes-page__categories"]}
            aria-label="دسته‌بندی کفش‌ها"
          >
            <Link href="/category/women/shoes">
              کفش زنانه
            </Link>

            <Link href="/category/men/shoes">
              کفش مردانه
            </Link>

            <Link href="/category/kids/shoes">
              کفش بچگانه
            </Link>
          </nav>
        </header>

        <section
          className={styles["shoes-page__products"]}
          aria-labelledby="shoes-products-title"
        >
          <div className={styles["shoes-page__products-header"]}>
            <h2
              id="shoes-products-title"
              className={styles["shoes-page__products-title"]}
            >
              محصولات کفش
            </h2>

            <span className={styles["shoes-page__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["shoes-page__empty"]}>
              در حال حاضر محصولی در دسته کفش ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
