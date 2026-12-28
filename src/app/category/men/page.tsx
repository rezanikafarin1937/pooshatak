
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudience } from "@/services/products";

import styles from "./Men.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/men";

export const metadata: Metadata = {
  title: "خرید پوشاک مردانه | انواع لباس، کفش و اکسسوری مردانه | پوشاتک",
  description:
    "خرید انواع پوشاک مردانه شامل لباس، کفش، کیف و اکسسوری با قیمت مناسب از فروشگاه اینترنتی پوشاتک. مشاهده و انتخاب محصولات متنوع مردانه.",
  keywords: [
    "خرید لباس مردانه",
    "پوشاک مردانه",
    "خرید کفش مردانه",
    "کیف مردانه",
    "اکسسوری مردانه",
    "فروشگاه پوشاک مردانه",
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
    title: "خرید پوشاک مردانه | فروشگاه پوشاتک",
    description:
      "مشاهده و خرید انواع لباس، کفش و اکسسوری مردانه از فروشگاه پوشاتک.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "پوشاک مردانه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید پوشاک مردانه | پوشاتک",
    description:
      "انواع پوشاک مردانه را در فروشگاه اینترنتی پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

const categories = [
  {
    title: "لباس مردانه",
    href: "/category/men/clothing",
  },
  {
    title: "کفش مردانه",
    href: "/category/men/shoes",
  },
  {
    title: "کیف مردانه",
    href: "/category/men/bags",
  },
  {
    title: "اکسسوری مردانه",
    href: "/category/men/accessories",
  },
];

export default async function MenPage() {
  const products = await getProductsByAudience("men");

  return (
    <main className={styles["men-page"]}>
      <Container>
        <nav className={styles["men-page__breadcrumb"]} aria-label="مسیر صفحه">
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">مردانه</span>
        </nav>

        <header className={styles["men-page__header"]}>
          <h1 className={styles["men-page__title"]}>
            پوشاک مردانه
          </h1>

          <p className={styles["men-page__description"]}>
            مجموعه‌ای از انواع لباس، کفش، کیف و اکسسوری مردانه را در پوشاتک
            مشاهده کنید و متناسب با سلیقه خود انتخاب کنید.
          </p>
        </header>

        <nav
          className={styles["men-page__categories"]}
          aria-label="دسته‌بندی محصولات مردانه"
        >
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className={styles["men-page__category-link"]}
            >
              {category.title}
            </Link>
          ))}
        </nav>

        <section
          className={styles["men-page__products"]}
          aria-labelledby="men-products-title"
        >
          <div className={styles["men-page__products-header"]}>
            <h2
              id="men-products-title"
              className={styles["men-page__products-title"]}
            >
              محصولات مردانه
            </h2>

            <span className={styles["men-page__products-count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["men-page__empty"]}>
              در حال حاضر محصولی در این دسته‌بندی ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
