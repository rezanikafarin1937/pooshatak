
import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/types/product";

import styles from "./ProductCard.module.scss";

type ProductCardProps = {
  product: Product;
};

const priceFormatter = new Intl.NumberFormat("fa-IR");

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.discount;

  const discountAmount =
    discount?.type === "percentage"
      ? Math.round((product.price * discount.value) / 100)
      : discount?.type === "fixed"
        ? discount.value
        : 0;

  const finalPrice = Math.max(0, product.price - discountAmount);

  const hasDiscount = discountAmount > 0;

  const discountLabel =
    discount?.type === "percentage"
      ? `${priceFormatter.format(discount.value)}٪ تخفیف`
      : "تخفیف";

  const productHref = `/products/${encodeURIComponent(product.id)}`;

  return (
    <article className={styles["product-card"]}>
      <Link
        href={productHref}
        className={styles["product-card__link"]}
        aria-label={`مشاهده جزئیات ${product.title}`}
      >
        <div className={styles["product-card__image-wrapper"]}>
          {product.image ? (
            <Image
              src={product.image}
              alt={`${product.title}، ${product.category}`}
              fill
              sizes="(max-width: 576px) 46vw, (max-width: 992px) 30vw, (max-width: 1200px) 22vw, 270px"
              className={styles["product-card__image"]}
            />
          ) : (
            <div className={styles["product-card__image-placeholder"]}>
              تصویر محصول موجود نیست
            </div>
          )}

          {hasDiscount && (
            <span className={styles["product-card__discount-badge"]}>
              {discountLabel}
            </span>
          )}
        </div>

        <div className={styles["product-card__content"]}>
          <span className={styles["product-card__category"]}>
            {product.category}
          </span>

          <h3 className={styles["product-card__title"]}>
            {product.title}
          </h3>

          <div className={styles["product-card__price-wrapper"]}>
            {hasDiscount && (
              <del className={styles["product-card__old-price"]}>
                {priceFormatter.format(product.price)}
                <span> تومان</span>
              </del>
            )}

            <p className={styles["product-card__price"]}>
              <strong>{priceFormatter.format(finalPrice)}</strong>
              <span>تومان</span>
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
