"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

import styles from "./ProductPurchase.module.scss";

type ProductPurchaseProps = {
  product: {
    id: string;
    title: string;
    price: number;
    currency: string;
    image: string | null;
  };
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export default function ProductPurchase({
  product,
}: ProductPurchaseProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const router = useRouter();
  const { addToCart } = useCart();

  const increase = () => {
    setQuantity((current) => current + 1);
  };

  const decrease = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleBuy = () => {
    if (isAdding) return;

    setIsAdding(true);

    addToCart(product, quantity);

    router.push("/cart");
  };

  return (
    <div className={styles["product-purchase"]}>
      <div className={styles["product-purchase__quantity-row"]}>
        <span className={styles["product-purchase__label"]}>
          تعداد خرید
        </span>

        <div
          className={styles["product-purchase__quantity"]}
          aria-label="انتخاب تعداد محصول"
        >
          <button
            type="button"
            onClick={increase}
            className={styles["product-purchase__quantity-button"]}
            aria-label="افزایش تعداد"
            disabled={isAdding}
          >
            +
          </button>

          <span
            className={styles["product-purchase__quantity-value"]}
            aria-live="polite"
          >
            {formatPrice(quantity)}
          </span>

          <button
            type="button"
            onClick={decrease}
            disabled={quantity <= 1 || isAdding}
            className={styles["product-purchase__quantity-button"]}
            aria-label="کاهش تعداد"
          >
            −
          </button>
        </div>
      </div>

      <div className={styles["product-purchase__total"]}>
        <span>مبلغ این خرید</span>

        <strong>
          {formatPrice(product.price * quantity)}
          <small>{product.currency}</small>
        </strong>
      </div>

      <button
        type="button"
        onClick={handleBuy}
        disabled={isAdding}
        className={styles["product-purchase__button"]}
      >
        <span className={styles["product-purchase__button-icon"]}>
          🛒
        </span>

        {isAdding ? "در حال انتقال به سبد خرید..." : "خرید محصول"}
      </button>
    </div>
  );
}
