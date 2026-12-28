import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import styles from "./Scarves.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/accessories/scarves";

export const metadata: Metadata = {
  title: "خرید شال و روسری | انواع شال و روسری زنانه | پوشاتک",
  description:
    "خرید انواع شال و روسری با طرح‌ها و رنگ‌های متنوع از فروشگاه پوشاتک. مدل‌های مختلف شال و روسری برای استایل روزمره و رسمی.",
  keywords: [
    "خرید شال",
    "خرید روسری",
    "شال زنانه",
    "روسری زنانه",
    "انواع شال و روسری",
    "شال و روسری جدید",
    "اکسسوری زنانه",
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
    title: "خرید شال و روسری | پوشاتک",
    description:
      "مشاهده و خرید انواع شال و روسری با طرح‌ها و رنگ‌های متنوع در فروشگاه پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید شال و روسری از پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید شال و روسری | پوشاتک",
    description:
      "انواع شال و روسری با مدل‌ها و رنگ‌های متنوع در فروشگاه اینترنتی پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function ScarvesPage() {
  const allProducts = await getAllProducts();

  const products = allProducts.filter((product) => {
    const title = product.title;

    return title.includes("شال") || title.includes("روسری");
  });

  return (
    <main className={styles.scarves}>
      <Container>
        <nav className={styles.scarves__breadcrumb} aria-label="مسیر صفحه">
          <Link href="/">خانه</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category">دسته‌بندی‌ها</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category/accessories">اکسسوری</Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">شال و روسری</span>
        </nav>

        <header className={styles.scarves__header}>
          <h1 className={styles.scarves__title}>
            خرید انواع شال و روسری
          </h1>

          <p className={styles.scarves__description}>
            شال و روسری از اکسسوری‌های پرکاربرد در استایل روزمره و رسمی
            هستند. در این بخش می‌توانید مدل‌های متنوع شال و روسری را
            با طرح‌ها و رنگ‌های مختلف مشاهده کنید و متناسب با سلیقه
            و پوشش خود انتخاب کنید.
          </p>

          <Link
            href="/category/accessories"
            className={styles.scarves__backLink}
          >
            مشاهده همه اکسسوری‌ها
          </Link>
        </header>

        <section
          className={styles.scarves__products}
          aria-labelledby="scarves-products-title"
        >
          <div className={styles.scarves__productsHeader}>
            <h2
              id="scarves-products-title"
              className={styles.scarves__productsTitle}
            >
              محصولات شال و روسری
            </h2>

            <span className={styles.scarves__count}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles.scarves__empty}>
              در حال حاضر محصولی در دسته شال و روسری ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
