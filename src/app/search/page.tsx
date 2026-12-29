import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import ProductsInfiniteList from "@/components/products/ProductsInfiniteList";
import { getAllProducts } from "@/services/products";

import SearchForm from "./SearchForm";
import styles from "./Search.module.scss";

const SITE_URL = "https://pooshatak.ir";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string | string[];
  }>;
};

function normalizeSearchText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ");
}

function getSearchQuery(value?: string | string[]): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, 100);
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const params = await searchParams;
  const query = getSearchQuery(params.q);

  const title = query
    ? `نتایج جست‌وجوی ${query} | پوشاتک`
    : "جست‌وجوی محصولات | پوشاتک";

  const description = query
    ? `نتایج جست‌وجوی ${query} در فروشگاه پوشاتک؛ محصولات مرتبط را مشاهده و انتخاب کنید.`
    : "در میان محصولات پوشاتک جست‌وجو کنید و لباس، کفش، کیف و اکسسوری موردنظر خود را پیدا کنید.";

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `${SITE_URL}/search`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/search`,
      siteName: "پوشاتک",
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;
  const query = getSearchQuery(params.q);
  const normalizedQuery = normalizeSearchText(query);

  const allProducts = await getAllProducts();

  const searchResults = normalizedQuery
    ? allProducts.filter((product) => {
        const searchableText = normalizeSearchText(
          [
            product.title,
            product.category,
            product.usage,
          ]
            .filter(Boolean)
            .join(" "),
        );

        return searchableText.includes(normalizedQuery);
      })
    : [];

  return (
    <main className={styles["search-page"]}>
      <Container>
        <div className={styles["search-page__breadcrumb"]}>
          <Link href="/">خانه</Link>
          <span aria-hidden="true">/</span>
          <span>جست‌وجو</span>
        </div>

        <header className={styles["search-header"]}>
          <div className={styles["search-header__content"]}>
            <span className={styles["search-header__eyebrow"]}>
              محصول موردعلاقه‌ات را پیدا کن
            </span>

            <h1 className={styles["search-header__title"]}>
              جست‌وجو در پوشاتک
            </h1>

            <p className={styles["search-header__description"]}>
              نام محصول، دسته‌بندی یا چیزی را که به دنبالش هستی
              بنویس.
            </p>
          </div>

          <div
            className={styles["search-header__decoration"]}
            aria-hidden="true"
          >
            ✦
          </div>
        </header>

        <section
          className={styles["search-box"]}
          aria-label="جست‌وجوی محصولات"
        >
          <SearchForm query={query} />
        </section>

        {!query ? (
          <section className={styles["search-empty"]}>
            <div className={styles["search-empty__icon"]}>
              <span aria-hidden="true">⌕</span>
            </div>

            <h2 className={styles["search-empty__title"]}>
              دنبال چه محصولی هستی؟
            </h2>

            <p className={styles["search-empty__description"]}>
              عبارت موردنظرت را در کادر بالا وارد کن تا محصولات
              مرتبط را برایت پیدا کنیم.
            </p>

            <Link
              href="/products"
              className={styles["search-empty__link"]}
            >
              مشاهده همه محصولات
              <span aria-hidden="true">←</span>
            </Link>
          </section>
        ) : searchResults.length > 0 ? (
          <section className={styles["search-results"]}>
            <div className={styles["search-results__header"]}>
              <div>
                <span className={styles["search-results__eyebrow"]}>
                  نتیجه جست‌وجو
                </span>

                <h2 className={styles["search-results__title"]}>
                  نتایج برای «{query}»
                </h2>
              </div>

              <span className={styles["search-results__count"]}>
                {new Intl.NumberFormat("fa-IR").format(
                  searchResults.length,
                )}{" "}
                محصول پیدا شد
              </span>
            </div>

            <ProductsInfiniteList
              products={searchResults}
              limit={10}
            />
          </section>
        ) : (
          <section className={styles["search-empty"]}>
            <div className={styles["search-empty__icon"]}>
              <span aria-hidden="true">⌕</span>
            </div>

            <span className={styles["search-empty__eyebrow"]}>
              نتیجه‌ای پیدا نشد
            </span>

            <h2 className={styles["search-empty__title"]}>
              محصولی برای «{query}» پیدا نکردیم!
            </h2>

            <p className={styles["search-empty__description"]}>
              ممکن است نام محصول را متفاوت نوشته باشی. عبارت
              دیگری را امتحان کن یا همه محصولات را ببین.
            </p>

            <div className={styles["search-empty__actions"]}>
              <Link
                href="/products"
                className={styles["search-empty__link"]}
              >
                مشاهده همه محصولات
                <span aria-hidden="true">←</span>
              </Link>

              <Link
                href="/search"
                className={styles["search-empty__secondary"]}
              >
                جست‌وجوی دوباره
              </Link>
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}
