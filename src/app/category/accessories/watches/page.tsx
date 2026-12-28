import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import styles from "./Watches.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/accessories/watches";

export const metadata: Metadata = {
  title: "خرید ساعت | انواع ساعت مچی زنانه و مردانه | پوشاتک",
  description:
    "مشاهده و خرید انواع ساعت مچی با طرح‌ها و مدل‌های متنوع در فروشگاه پوشاتک. انتخاب ساعت مناسب برای استایل روزمره و رسمی با قیمت مناسب.",
  keywords: [
    "خرید ساعت",
    "خرید ساعت مچی",
    "ساعت زنانه",
    "ساعت مردانه",
    "انواع ساعت مچی",
    "اکسسوری ساعت",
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
    title: "خرید ساعت مچی | پوشاتک",
    description:
      "انواع ساعت مچی با مدل‌های متنوع برای سلیقه‌های مختلف در فروشگاه پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید انواع ساعت مچی از پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید ساعت مچی | پوشاتک",
    description:
      "مشاهده انواع ساعت مچی در فروشگاه اینترنتی پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function WatchesPage() {
  const allProducts = await getAllProducts();

  const products = allProducts.filter((product) =>
    product.title.includes("ساعت"),
  );

  return (
    <main className={styles.watches}>
      <Container>
        <nav className={styles.watches__breadcrumb} aria-label="مسیر صفحه">
          <Link href="/">خانه</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category">دسته‌بندی‌ها</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category/accessories">اکسسوری</Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">ساعت</span>
        </nav>

        <header className={styles.watches__header}>
          <h1 className={styles.watches__title}>
            خرید انواع ساعت مچی
          </h1>

          <p className={styles.watches__description}>
            ساعت مچی یکی از اکسسوری‌های کاربردی و جذاب برای تکمیل استایل
            روزمره و رسمی است. در این بخش می‌توانید مدل‌های مختلف ساعت
            را مشاهده کنید و متناسب با سلیقه خود انتخاب مناسبی داشته باشید.
          </p>

          <Link
            href="/category/accessories"
            className={styles.watches__backLink}
          >
            مشاهده همه اکسسوری‌ها
          </Link>
        </header>

        <section
          className={styles.watches__products}
          aria-labelledby="watches-products-title"
        >
          <div className={styles.watches__productsHeader}>
            <h2
              id="watches-products-title"
              className={styles.watches__productsTitle}
            >
              محصولات ساعت
            </h2>

            <span className={styles.watches__count}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles.watches__empty}>
              در حال حاضر محصولی در دسته ساعت ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
