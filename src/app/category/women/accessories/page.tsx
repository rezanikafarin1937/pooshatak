
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Accessories.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/women/accessories";

export const metadata: Metadata = {
  title: "خرید اکسسوری زنانه | انواع اکسسوری و زیورآلات زنانه | پوشاتک",
  description:
    "خرید انواع اکسسوری زنانه با مدل‌های متنوع از فروشگاه پوشاتک. مشاهده کلاه، کمربند، شال، روسری و سایر اکسسوری‌های زنانه.",
  keywords: [
    "خرید اکسسوری زنانه",
    "اکسسوری زنانه",
    "قیمت اکسسوری زنانه",
    "کلاه زنانه",
    "کمربند زنانه",
    "شال زنانه",
    "روسری زنانه",
    "خرید اینترنتی اکسسوری",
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
    title: "خرید اکسسوری زنانه | فروشگاه پوشاتک",
    description:
      "مشاهده و خرید انواع اکسسوری زنانه با مدل‌های متنوع و قیمت مناسب.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید اکسسوری زنانه از فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید اکسسوری زنانه | پوشاتک",
    description:
      "انواع اکسسوری زنانه با مدل‌های متنوع در فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function WomenAccessoriesPage() {
  const products = await getProductsByAudienceAndCategory(
    "women",
    "accessories",
  );

  return (
    <main className={styles["women-accessories"]}>
      <Container>
        <nav
          className={styles["women-accessories__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/women">زنانه</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">اکسسوری زنانه</span>
        </nav>

        <header className={styles["women-accessories__header"]}>
          <h1 className={styles["women-accessories__title"]}>
            خرید اکسسوری زنانه
          </h1>

          <p className={styles["women-accessories__description"]}>
            در این بخش می‌توانید انواع اکسسوری زنانه را مشاهده کنید.
            اکسسوری‌هایی مانند کلاه، کمربند، شال و روسری می‌توانند
            جلوه متفاوتی به استایل شما ببخشند.
          </p>
        </header>

        <section
          className={styles["women-accessories__products"]}
          aria-labelledby="women-accessories-products-title"
        >
          <div className={styles["women-accessories__products-header"]}>
            <h2
              id="women-accessories-products-title"
              className={styles["women-accessories__products-title"]}
            >
              محصولات اکسسوری زنانه
            </h2>

            <span className={styles["women-accessories__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["women-accessories__empty"]}>
              در حال حاضر محصولی در این دسته‌بندی موجود نیست.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
