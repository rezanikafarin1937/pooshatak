
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Shoes.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/men/shoes";

export const metadata: Metadata = {
  title: "خرید کفش مردانه | انواع کفش مردانه با قیمت مناسب | پوشاتک",
  description:
    "انواع کفش مردانه شامل کفش اسپرت، روزمره، جورابی و صندل مردانه را در فروشگاه پوشاتک مشاهده کنید و متناسب با نیاز خود انتخاب کنید.",
  keywords: [
    "خرید کفش مردانه",
    "قیمت کفش مردانه",
    "کفش اسپرت مردانه",
    "کفش روزمره مردانه",
    "صندل مردانه",
    "کفش جورابی مردانه",
    "فروشگاه پوشاک پوشاتک",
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
    title: "خرید کفش مردانه | پوشاتک",
    description:
      "مشاهده و خرید انواع کفش مردانه، کفش اسپرت، روزمره و صندل از فروشگاه پوشاتک.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "انواع کفش مردانه در فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید کفش مردانه | پوشاتک",
    description:
      "انواع کفش مردانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function MenShoesPage() {
  const products = await getProductsByAudienceAndCategory(
    "men",
    "shoes",
  );

  return (
    <main className={styles["men-shoes"]}>
      <Container>
        <nav
          className={styles["men-shoes__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/men">مردانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">کفش مردانه</span>
        </nav>

        <header className={styles["men-shoes__header"]}>
          <h1 className={styles["men-shoes__title"]}>
            کفش مردانه
          </h1>

          <p className={styles["men-shoes__description"]}>
            در این بخش می‌توانید انواع کفش مردانه، از مدل‌های
            اسپرت و روزمره تا کفش‌های جورابی و صندل را مشاهده
            کنید و مدل موردنظر خود را انتخاب کنید.
          </p>

          <p className={styles["men-shoes__count"]}>
            {products.length.toLocaleString("fa-IR")} محصول
          </p>
        </header>

        {products.length > 0 ? (
          <ProductsInfiniteList products={products} limit={10} />
        ) : (
          <p className={styles["men-shoes__empty"]}>
            در حال حاضر محصولی در دسته کفش مردانه ثبت نشده است.
          </p>
        )}
      </Container>
    </main>
  );
}
