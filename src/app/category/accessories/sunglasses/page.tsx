import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import styles from "./Sunglasses.module.scss";

const PAGE_URL = "https://pooshatak.ir/category/accessories/sunglasses";

export const metadata: Metadata = {
  title: "خرید عینک آفتابی | انواع عینک آفتابی زنانه و مردانه | پوشاتک",
  description:
    "خرید انواع عینک آفتابی زنانه و مردانه با مدل‌ها و طرح‌های متنوع از فروشگاه پوشاتک. مدل‌های مختلف عینک آفتابی را مشاهده و انتخاب کنید.",
  keywords: [
    "خرید عینک آفتابی",
    "عینک آفتابی زنانه",
    "عینک آفتابی مردانه",
    "انواع عینک آفتابی",
    "عینک آفتابی اسپرت",
    "عینک آفتابی شیک",
    "خرید آنلاین عینک آفتابی",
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
    title: "خرید عینک آفتابی | پوشاتک",
    description:
      "مشاهده و خرید انواع عینک آفتابی زنانه و مردانه از فروشگاه اینترنتی پوشاتک.",
    url: PAGE_URL,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "خرید عینک آفتابی از پوشاتک",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خرید عینک آفتابی | پوشاتک",
    description:
      "انواع عینک آفتابی زنانه و مردانه را در فروشگاه پوشاتک مشاهده کنید.",
    images: ["/images/og-image.jpg"],
  },
};

export default async function SunglassesPage() {
  const allProducts = await getAllProducts();

  const products = allProducts.filter((product) =>
    product.title.includes("عینک"),
  );

  return (
    <main className={styles["sunglasses-page"]}>
      <Container>
        <nav
          className={styles["sunglasses-page__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category">دسته‌بندی محصولات</Link>
          <span aria-hidden="true">/</span>
          <Link href="/category/accessories">اکسسوری</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">عینک آفتابی</span>
        </nav>

        <header className={styles["sunglasses-page__header"]}>
          <h1 className={styles["sunglasses-page__title"]}>
            خرید انواع عینک آفتابی
          </h1>

          <p className={styles["sunglasses-page__description"]}>
            عینک آفتابی یکی از اکسسوری‌های کاربردی برای تکمیل استایل و محافظت
            از چشم‌ها در برابر نور خورشید است. در این بخش می‌توانید مدل‌های
            مختلف عینک آفتابی را مشاهده کنید و متناسب با سلیقه خود انتخاب کنید.
          </p>

          <Link
            href="/category/accessories"
            className={styles["sunglasses-page__back-link"]}
          >
            مشاهده همه اکسسوری‌ها
          </Link>
        </header>

        <section
          className={styles["sunglasses-page__products"]}
          aria-labelledby="sunglasses-products-title"
        >
          <div className={styles["sunglasses-page__products-header"]}>
            <h2
              id="sunglasses-products-title"
              className={styles["sunglasses-page__products-title"]}
            >
              محصولات عینک آفتابی
            </h2>

            <span className={styles["sunglasses-page__products-count"]}>
              {products.length} محصول
            </span>
          </div>

          {products.length > 0 ? (
            <ProductsInfiniteList products={products} limit={10} />
          ) : (
            <p className={styles["sunglasses-page__empty"]}>
              در حال حاضر محصولی در دسته عینک آفتابی ثبت نشده است.
            </p>
          )}
        </section>
      </Container>
    </main>
  );
}
