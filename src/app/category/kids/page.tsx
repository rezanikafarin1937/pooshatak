import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getProductsByAudience } from "@/services/products";

import styles from "./Kids.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/kids";

export const metadata: Metadata = {
  title: "خرید لباس و پوشاک بچگانه | پوشاک کودک با قیمت مناسب | پوشاتک",
  description:
    "خرید انواع لباس، کفش، کیف و اکسسوری بچگانه از فروشگاه پوشاتک. مشاهده محصولات متنوع کودک با قیمت مناسب و کیفیت مطلوب.",
  keywords: [
    "خرید لباس بچگانه",
    "پوشاک کودک",
    "لباس کودک",
    "کفش بچگانه",
    "کیف بچگانه",
    "اکسسوری بچگانه",
    "خرید لباس کودک",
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
    title: "خرید لباس و پوشاک بچگانه | پوشاتک",
    description:
      "انواع لباس، کفش، کیف و اکسسوری بچگانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "پوشاک بچگانه فروشگاه پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید لباس و پوشاک بچگانه | پوشاتک",
    description:
      "خرید انواع پوشاک بچگانه با قیمت مناسب از فروشگاه پوشاتک.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function KidsPage() {
  const products = await getProductsByAudience("kids");

  return (
    <main className={styles["kids-page"]}>
      <Container>
        <nav
          className={styles["kids-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">بچگانه</span>
        </nav>

        <header className={styles["kids-page__header"]}>
          <h1 className={styles["kids-page__title"]}>
            خرید لباس و پوشاک بچگانه
          </h1>

          <p className={styles["kids-page__description"]}>
            در این بخش می‌توانید انواع لباس، کفش، کیف و اکسسوری بچگانه
            را مشاهده کنید و متناسب با نیاز کودک خود انتخاب مناسبی داشته باشید.
          </p>
        </header>

        <nav
          className={styles["kids-page__categories"]}
          aria-label="دسته‌بندی پوشاک بچگانه"
        >
          <Link href="/category/kids/clothing">
            لباس بچگانه
          </Link>

          <Link href="/category/kids/shoes">
            کفش بچگانه
          </Link>

          <Link href="/category/kids/bags">
            کیف بچگانه
          </Link>

          <Link href="/category/kids/accessories">
            اکسسوری بچگانه
          </Link>

          <Link href="/category/kids/boys">
            پوشاک پسرانه
          </Link>

          <Link href="/category/kids/girls">
            پوشاک دخترانه
          </Link>
        </nav>

        <section className={styles["kids-page__products"]}>
          <div className={styles["kids-page__products-header"]}>
            <h2 className={styles["kids-page__products-title"]}>
              همه محصولات بچگانه
            </h2>

            <span className={styles["kids-page__products-count"]}>
              {products.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["kids-page__empty"]}>
              در حال حاضر محصولی در دسته بچگانه ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
