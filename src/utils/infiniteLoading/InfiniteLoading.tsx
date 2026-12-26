
"use client";

import {
  cloneElement,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { ReactElement } from "react";
import type { Product } from "@/types/product";

import styles from "./infiniteLoading.module.scss";

type InfiniteLoadingProps = {
  products: Product[];
  limit?: number;
  children: ReactElement<{
    product?: Product;
  }>;
  setLength?: (length: number) => void;
};

export default function InfiniteLoading({
  products = [],
  limit = 10,
  children,
  setLength,
}: InfiniteLoadingProps) {
  const [page, setPage] = useState(1);

  const endInfinite = useRef<HTMLDivElement>(null);

  const visibleProducts = useMemo(() => {
    return products.slice(0, page * limit);
  }, [products, page, limit]);

  useEffect(() => {
    setLength?.(products.length);
  }, [products.length, setLength]);

  useEffect(() => {
    setPage(1);
  }, [products]);

  useEffect(() => {
    const target = endInfinite.current;

    if (
      !target ||
      visibleProducts.length >= products.length
    ) {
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
  <div className={styles.cards}>
    {visibleProducts.map((product) => (
      <div key={product.id}>
        {cloneElement(children, {
          product,
        })}
      </div>
    ))}
  </div>
);

  // return (
  //   <div className={styles.cards}>
  //     {visibleProducts.map((product) =>
  //       cloneElement(children, {
  //         key: product.id,
  //         product,
  //       })
  //     )}

  //     {products.length === 0 && (
  //       <p role="status">
  //         در حال حاضر محصولی برای نمایش وجود ندارد.
  //       </p>
  //     )}

  //     {visibleProducts.length > 0 &&
  //       visibleProducts.length < products.length && (
  //         <p role="status" aria-live="polite">
  //           محصولات بیشتری در حال بارگذاری هستند...
  //         </p>
  //       )}

  //     {products.length > 0 &&
  //       visibleProducts.length === products.length && (
  //         <p role="status">
  //           همه محصولات نمایش داده شدند.
  //         </p>
  //       )}

  //     <div
  //       ref={endInfinite}
  //       aria-hidden="true"
  //       className={styles.sentinel}
  //     />
  //   </div>
  // );
}
