
import Link from "next/link";

import { getFeaturedProducts } from "@/services/products";

import ProductCard from "./ProductCard/ProductCard";

import styles from "./FeaturedProducts.module.scss";

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  if (!products.length) return null;

  return (
    <section
      className={styles["featured-products"]}
      aria-labelledby="featured-products-title"
    >
      <div className={styles["featured-products__container"]}>
        <header className={styles["featured-products__header"]}>
          <div className={styles["featured-products__heading"]}>
            <span className={styles["featured-products__eyebrow"]}>
              انتخاب‌های پوشاتک
            </span>

            <h2
              id="featured-products-title"
              className={styles["featured-products__title"]}
            >
              محصولات منتخب
            </h2>

            <p className={styles["featured-products__description"]}>
              مجموعه‌ای از پوشاک، کفش و اکسسوری با تنوعی از
              طرح‌ها و سلیقه‌ها برای انتخابی راحت‌تر.
            </p>
          </div>

          <Link
            href="/category"
            className={styles["featured-products__view-all"]}
          >
            مشاهده همه محصولات
            <span aria-hidden="true">←</span>
          </Link>
        </header>

        <ul className={styles["featured-products__grid"]}>
          {products.map((product) => (
            <li
              key={product.id}
              className={styles["featured-products__item"]}
            >
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
