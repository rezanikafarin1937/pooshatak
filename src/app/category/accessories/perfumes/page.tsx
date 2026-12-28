import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import styles from "./Perfumes.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/accessories/perfumes";

export const metadata: Metadata = {
  title: "خرید عطر و ادکلن | انواع عطر زنانه و مردانه | پوشاتک",
  description:
    "خرید و مشاهده انواع عطر و ادکلن زنانه و مردانه در فروشگاه پوشاتک. مدل‌های متنوع عطر و ادکلن را بررسی کنید و انتخابی متناسب با سلیقه خود داشته باشید.",
  keywords: [
    "خرید عطر",
    "خرید ادکلن",
    "عطر زنانه",
    "عطر مردانه",
    "ادکلن زنانه",
    "ادکلن مردانه",
    "انواع عطر و ادکلن",
    "خرید آنلاین عطر",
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
    title: "خرید عطر و ادکلن | انواع عطر زنانه و مردانه | پوشاتک",
    description:
      "مشاهده انواع عطر و ادکلن زنانه و مردانه در فروشگاه اینترنتی پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید عطر و ادکلن از پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید عطر و ادکلن | پوشاتک",
    description:
      "انواع عطر و ادکلن زنانه و مردانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function PerfumesPage() {
  const allProducts = await getAllProducts();

  const products = allProducts.filter((product) => {
    const title = product.title;

    return (
      title.includes("عطر") ||
      title.includes("ادکلن") ||
      title.includes("پرفیوم")
    );
  });

  return (
    <main className={styles["perfumes-page"]}>
      <Container>
        <nav
          className={styles["perfumes-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/accessories">اکسسوری</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">عطر و ادکلن</span>
        </nav>

        <header className={styles["perfumes-page__header"]}>
          <h1 className={styles["perfumes-page__title"]}>
            خرید انواع عطر و ادکلن
          </h1>

          <p className={styles["perfumes-page__description"]}>
            عطر و ادکلن از عناصر مهم در تکمیل استایل و ایجاد رایحه‌ای
            ماندگار هستند. در این بخش می‌توانید محصولات عطر و ادکلن را
            مشاهده کنید و متناسب با سلیقه خود انتخاب کنید.
          </p>

          <Link
            href="/category/accessories"
            className={styles["perfumes-page__back-link"]}
          >
            مشاهده همه اکسسوری‌ها
          </Link>
        </header>

        <section
          className={styles["perfumes-page__products"]}
          aria-labelledby="perfumes-products-title"
        >
          <div className={styles["perfumes-page__products-header"]}>
            <h2
              id="perfumes-products-title"
              className={styles["perfumes-page__products-title"]}
            >
              محصولات عطر و ادکلن
            </h2>

            <span className={styles["perfumes-page__products-count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["perfumes-page__empty"]}>
              در حال حاضر محصولی در دسته عطر و ادکلن ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
