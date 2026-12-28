
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Accessories.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/men/accessories";

export const metadata: Metadata = {
  title: "خرید اکسسوری مردانه | انواع لوازم جانبی مردانه | پوشاتک",
  description:
    "انواع اکسسوری مردانه شامل کمربند، کلاه، شال و سایر لوازم جانبی را در فروشگاه پوشاتک مشاهده کنید.",
  keywords: [
    "خرید اکسسوری مردانه",
    "اکسسوری مردانه",
    "قیمت اکسسوری مردانه",
    "کمربند مردانه",
    "کلاه مردانه",
    "شال مردانه",
    "لوازم جانبی مردانه",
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
    title: "خرید اکسسوری مردانه | پوشاتک",
    description:
      "مشاهده انواع اکسسوری و لوازم جانبی مردانه در فروشگاه پوشاتک.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "اکسسوری مردانه در فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید اکسسوری مردانه | پوشاتک",
    description:
      "انواع اکسسوری مردانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function MenAccessoriesPage() {
  const products = await getProductsByAudienceAndCategory(
    "men",
    "accessories",
  );

  return (
    <main className={styles["men-accessories"]}>
      <Container>
        <nav
          className={styles["men-accessories__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/men">مردانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">اکسسوری مردانه</span>
        </nav>

        <header className={styles["men-accessories__header"]}>
          <h1 className={styles["men-accessories__title"]}>
            اکسسوری مردانه
          </h1>

          <p className={styles["men-accessories__description"]}>
            در این بخش می‌توانید انواع اکسسوری مردانه و
            لوازم جانبی مناسب استفاده روزمره را مشاهده کنید.
            اکسسوری‌ها می‌توانند تکمیل‌کننده استایل و
            پوشش روزانه شما باشند.
          </p>

          <p className={styles["men-accessories__count"]}>
            {products.length.toLocaleString("fa-IR")} محصول
          </p>
        </header>

        {products.length > 0 ? (
          <ProductsInfiniteList products={products} limit={10} />
        ) : (
          <p className={styles["men-accessories__empty"]}>
            در حال حاضر محصولی در دسته اکسسوری مردانه ثبت نشده است.
          </p>
        )}
      </Container>
    </main>
  );
}
