
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { Product } from "@/types/product";

import ProductCardItem from "./ProductCardItem";

import styles from "./ProductsInfiniteList.module.scss";

type ProductsInfiniteListProps = {
  products: Product[];
  limit?: number;
};

export default function ProductsInfiniteList({
  products,
  limit = 10,
}: ProductsInfiniteListProps) {
  const [page, setPage] = useState(1);

  const endInfinite = useRef<HTMLDivElement>(null);

  const visibleProducts = useMemo(
    () => products.slice(0, page * limit),
    [products, page, limit]
  );

  useEffect(() => {
    setPage(1);
  }, [products]);

  useEffect(() => {
    const target = endInfinite.current;

    if (!target || visibleProducts.length >= products.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;

        observer.unobserve(target);

        setPage((currentPage) => {
          const maxPage = Math.ceil(products.length / limit);

          return currentPage < maxPage
            ? currentPage + 1
            : currentPage;
        });
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [visibleProducts.length, products.length, limit]);

  return (
    <div className={styles["products-list"]}>
      <ul className={styles["products-list__grid"]}>
        {visibleProducts.map((product) => (
          <li
            key={product.id}
            className={styles["products-list__item"]}
          >
            <ProductCardItem product={product} />
          </li>
        ))}
      </ul>

      {products.length === 0 && (
        <p
          className={styles["products-list__status"]}
          role="status"
        >
          در حال حاضر محصولی برای نمایش وجود ندارد.
        </p>
      )}

      {visibleProducts.length > 0 &&
        visibleProducts.length < products.length && (
          <p
            className={styles["products-list__status"]}
            role="status"
            aria-live="polite"
          >
            محصولات بیشتری در حال بارگذاری هستند...
          </p>
        )}

      {products.length > 0 &&
        visibleProducts.length === products.length && (
          <p
            className={styles["products-list__status"]}
            role="status"
          >
            همه محصولات نمایش داده شدند.
          </p>
        )}

      <div
        ref={endInfinite}
        className={styles["products-list__sentinel"]}
        aria-hidden="true"
      />
    </div>
  );
}
