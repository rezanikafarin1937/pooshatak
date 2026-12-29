"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

import styles from "./Cart.module.scss";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export default function CartPageClient() {
  const {
    items,
    totalQuantity,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <section className={styles["cart-page"]}>
        <div className={styles["cart-page__container"]}>
          <div className={styles["cart-page__breadcrumb"]}>
            <Link href="/">خانه</Link>
            <span>/</span>
            <span>سبد خرید</span>
          </div>

          <div className={styles["cart-empty"]}>
            <div className={styles["cart-empty__icon"]}>
              🛍️
            </div>

            <span className={styles["cart-empty__eyebrow"]}>
              انتخاب‌های خوب از همین‌جا شروع می‌شوند
            </span>

            <h1 className={styles["cart-empty__title"]}>
              سبد خرید شما خالی است!
            </h1>

            <p className={styles["cart-empty__description"]}>
              هنوز محصولی انتخاب نکرده‌اید. به دنیای محصولات
              پوشاتک سر بزنید و چیزی را که دوست دارید انتخاب کنید.
            </p>

            <Link
              href="/products"
              className={styles["cart-empty__button"]}
            >
              مشاهده محصولات
              <span aria-hidden="true">←</span>
            </Link>

            <div className={styles["cart-empty__trust"]}>
              <span>✓</span>
              با خیال راحت انتخاب کنید
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles["cart-page"]}>
      <div className={styles["cart-page__container"]}>
        <div className={styles["cart-page__breadcrumb"]}>
          <Link href="/">خانه</Link>
          <span>/</span>
          <span>سبد خرید</span>
        </div>

        <header className={styles["cart-header"]}>
          <div className={styles["cart-header__content"]}>
            <span className={styles["cart-header__eyebrow"]}>
              انتخاب‌های دوست‌داشتنی شما
            </span>

            <h1 className={styles["cart-header__title"]}>
              سبد خرید شما
            </h1>

            <p className={styles["cart-header__description"]}>
              انتخاب‌های شما آماده‌اند؛ جزئیات سفارش را بررسی کنید.
            </p>
          </div>

          <div className={styles["cart-header__count"]}>
            <span className={styles["cart-header__count-icon"]}>
              🛒
            </span>

            <div>
              <strong>{formatPrice(totalQuantity)}</strong>
              <span>عدد محصول</span>
            </div>
          </div>
        </header>

        <div className={styles["cart-layout"]}>
          <div className={styles["cart-items"]}>
            <div className={styles["cart-items__heading"]}>
              <h2>محصولات انتخاب‌شده</h2>

              <button
                type="button"
                onClick={clearCart}
                className={styles["cart-items__clear"]}
              >
                پاک‌کردن سبد خرید
              </button>
            </div>

            {items.map((item) => (
              <article
                key={item.id}
                className={styles["cart-item"]}
              >
                <div className={styles["cart-item__image-wrapper"]}>
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.title}
                      className={styles["cart-item__image"]}
                    />
                  ) : (
                    <div className={styles["cart-item__image-placeholder"]}>
                      🛍️
                    </div>
                  )}
                </div>

                <div className={styles["cart-item__details"]}>
                  <h3 className={styles["cart-item__title"]}>
                    {item.title}
                  </h3>

                  <p className={styles["cart-item__unit-price"]}>
                    قیمت هر عدد:{" "}
                    <strong>
                      {formatPrice(item.price)} {item.currency}
                    </strong>
                  </p>

                  <div className={styles["cart-item__actions"]}>
                    <div
                      className={styles["cart-item__quantity"]}
                      aria-label={`تعداد ${item.title}`}
                    >
                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        aria-label={`افزایش تعداد ${item.title}`}
                      >
                        +
                      </button>

                      <span aria-live="polite">
                        {formatPrice(item.quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                        disabled={item.quantity <= 1}
                        aria-label={`کاهش تعداد ${item.title}`}
                      >
                        −
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className={styles["cart-item__remove"]}
                    >
                      حذف محصول
                    </button>
                  </div>
                </div>

                <div className={styles["cart-item__price"]}>
                  <span>مبلغ محصول</span>

                  <strong>
                    {formatPrice(item.price * item.quantity)}
                  </strong>

                  <small>{item.currency}</small>
                </div>
              </article>
            ))}

            <Link
              href="/products"
              className={styles["cart-items__continue"]}
            >
              <span aria-hidden="true">→</span>
              ادامه مشاهده محصولات
            </Link>
          </div>

          <aside className={styles["cart-summary"]}>
            <div className={styles["cart-summary__heading"]}>
              <span>خلاصه سفارش</span>
              <span className={styles["cart-summary__icon"]}>✦</span>
            </div>

            <div className={styles["cart-summary__row"]}>
              <span>تعداد محصولات</span>
              <strong>{formatPrice(totalQuantity)} عدد</strong>
            </div>

            <div className={styles["cart-summary__row"]}>
              <span>جمع مبلغ محصولات</span>
              <strong>
                {formatPrice(totalPrice)} تومان
              </strong>
            </div>

            <div className={styles["cart-summary__divider"]} />

            <div className={styles["cart-summary__total"]}>
              <span>مبلغ کل سفارش</span>

              <strong>
                {formatPrice(totalPrice)}
                <small>تومان</small>
              </strong>
            </div>

            <div className={styles["cart-summary__notice"]}>
              <span>✓</span>
              انتخاب‌های شما در سبد خرید ذخیره شده‌اند.
            </div>

            <p className={styles["cart-summary__shipping"]}>
              هزینه ارسال در مرحله نهایی سفارش مشخص می‌شود.
            </p>

            <Link
              href="/products"
              className={styles["cart-summary__button"]}
            >
              ادامه خرید
              <span aria-hidden="true">←</span>
            </Link>

            <div className={styles["cart-summary__trust"]}>
              <span>♡</span>
              از انتخاب شما سپاسگزاریم
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
