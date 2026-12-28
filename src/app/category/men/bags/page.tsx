
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Bags.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/men/bags";

export const metadata: Metadata = {
  title: "خرید کیف مردانه | انواع کیف مردانه با قیمت مناسب | پوشاتک",
  description:
    "انواع کیف مردانه شامل کیف دوشی، کیف دستی، کیف پول و مدل‌های روزمره را در فروشگاه پوشاتک مشاهده کنید.",
  keywords: [
    "خرید کیف مردانه",
    "قیمت کیف مردانه",
    "کیف دوشی مردانه",
    "کیف دستی مردانه",
    "کیف پول مردانه",
    "کیف روزمره مردانه",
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
    title: "خرید کیف مردانه | پوشاتک",
    description:
      "مشاهده انواع کیف مردانه در فروشگاه پوشاتک.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "انواع کیف مردانه در فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید کیف مردانه | پوشاتک",
    description:
      "انواع کیف مردانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function MenBagsPage() {
  const products = await getProductsByAudienceAndCategory(
    "men",
    "bags",
  );

  return (
    <main className={styles["men-bags"]}>
      <Container>
        <nav
          className={styles["men-bags__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/men">مردانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">کیف مردانه</span>
        </nav>

        <header className={styles["men-bags__header"]}>
          <h1 className={styles["men-bags__title"]}>
            کیف مردانه
          </h1>

          <p className={styles["men-bags__description"]}>
            در این بخش می‌توانید انواع کیف مردانه را برای
            استفاده روزمره، محل کار و موقعیت‌های مختلف مشاهده
            کنید و مدل موردنظر خود را انتخاب کنید.
          </p>

          <p className={styles["men-bags__count"]}>
            {products.length.toLocaleString("fa-IR")} محصول
          </p>
        </header>

        {products.length > 0 ? (
          <ProductsInfiniteList products={products} limit={10} />
        ) : (
          <p className={styles["men-bags__empty"]}>
            در حال حاضر محصولی در دسته کیف مردانه ثبت نشده است.
          </p>
        )}
      </Container>
    </main>
  );
}
