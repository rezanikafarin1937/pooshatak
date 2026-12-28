import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudienceAndCategory } from "@/services/products";

import styles from "./Accessories.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/accessories";

export const metadata: Metadata = {
  title: "خرید اکسسوری | انواع اکسسوری زنانه، مردانه و بچگانه | پوشاتک",
  description:
    "خرید انواع اکسسوری زنانه، مردانه و بچگانه از فروشگاه پوشاتک. انواع اکسسوری و لوازم جانبی پوشاک را مشاهده و انتخاب کنید.",
  keywords: [
    "خرید اکسسوری",
    "اکسسوری",
    "اکسسوری زنانه",
    "اکسسوری مردانه",
    "اکسسوری بچگانه",
    "خرید اکسسوری اینترنتی",
    "ساعت",
    "شال و روسری",
    "کمربند",
    "عینک آفتابی",
    "عطر و ادکلن",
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
    title: "خرید انواع اکسسوری زنانه، مردانه و بچگانه | پوشاتک",
    description:
      "انواع اکسسوری زنانه، مردانه و بچگانه را در فروشگاه پوشاتک مشاهده و انتخاب کنید.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "انواع اکسسوری فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید انواع اکسسوری | پوشاتک",
    description:
      "مشاهده و خرید اکسسوری زنانه، مردانه و بچگانه از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function AccessoriesPage() {
  const [womenProducts, menProducts, kidsProducts] = await Promise.all([
    getProductsByAudienceAndCategory("women", "accessories"),
    getProductsByAudienceAndCategory("men", "accessories"),
    getProductsByAudienceAndCategory("kids", "accessories"),
  ]);

  const products = [
    ...womenProducts,
    ...menProducts,
    ...kidsProducts,
  ];

  return (
    <main className={styles["accessories-page"]}>
      <Container>
        <nav
          className={styles["accessories-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span>/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span>/</span>
          <span aria-current="page">اکسسوری</span>
        </nav>

        <header className={styles["accessories-page__header"]}>
          <h1 className={styles["accessories-page__title"]}>
            خرید انواع اکسسوری
          </h1>

          <p className={styles["accessories-page__description"]}>
            در این بخش می‌توانید انواع اکسسوری زنانه، مردانه و
            بچگانه را مشاهده کنید. محصولات متنوعی مانند ساعت،
            شال و روسری، کمربند، عینک آفتابی و سایر اکسسوری‌ها
            را بررسی کنید و متناسب با نیاز و سلیقه خود انتخاب کنید.
          </p>

          <nav
            className={styles["accessories-page__categories"]}
            aria-label="دسته‌بندی اکسسوری‌ها"
          >
            <Link href="/category/women/accessories">
              اکسسوری زنانه
            </Link>

            <Link href="/category/men/accessories">
              اکسسوری مردانه
            </Link>

            <Link href="/category/kids/accessories">
              اکسسوری بچگانه
            </Link>
          </nav>
        </header>

        <section
          className={styles["accessories-page__products"]}
          aria-labelledby="accessories-products-title"
        >
          <div className={styles["accessories-page__products-header"]}>
            <h2
              id="accessories-products-title"
              className={styles["accessories-page__products-title"]}
            >
              محصولات اکسسوری
            </h2>

            <span className={styles["accessories-page__count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["accessories-page__empty"]}>
              در حال حاضر محصولی در دسته اکسسوری ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
