
import Link from "next/link";
import styles from "./HeaderActions.module.scss";

export default function HeaderActions() {
  return (
    <div className={styles.actions}>
      <Link
        href="/account/login"
        className={styles.action}
        aria-label="ورود یا ثبت‌نام در حساب کاربری"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 21c0-4 2.8-6.5 7-6.5s7 2.5 7 6.5" />
        </svg>

        <span>ورود / عضویت</span>
      </Link>

      <Link
        href="/cart"
        className={styles.action}
        aria-label="مشاهده سبد خرید"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M4 8h16l-1.5 12h-13L4 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>

        <span>سبد خرید</span>
      </Link>
    </div>
  );
}
