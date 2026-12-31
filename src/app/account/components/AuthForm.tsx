"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./AuthForm.module.scss";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isLogin = mode === "login";

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");

    if (password.length < 8) {
      setMessage("رمز عبور باید حداقل ۸ کاراکتر داشته باشد.");
      return;
    }

    if (!isLogin) {
      const confirmPassword = String(
        formData.get("confirmPassword") ?? "",
      );

      if (password !== confirmPassword) {
        setMessage("رمز عبور و تکرار آن یکسان نیستند.");
        return;
      }
    }

    setMessage(
      isLogin
        ? "این قابلیت در نسخه نمایشی سایت فعال نیست."
        : "ثبت‌نام واقعی در نسخه فعلی سایت فعال نیست.",
    );
  };

  return (
    <section className={styles["auth-form"]}>
      <div className={styles["auth-form__card"]}>
        <Link href="/" className={styles["auth-form__logo"]}>
          پوشاتک
        </Link>

        {/* اطلاعیه نسخه نمایشی */}
        <div
          className={styles["auth-form__notice"]}
          role="note"
        >
          <strong className={styles["auth-form__notice-title"]}>
            نسخه نمایشی و نمونه‌کار فرانت‌اند
          </strong>

          <p className={styles["auth-form__notice-text"]}>
            این وب‌سایت با هدف نمایش توانایی‌های طراحی و توسعه
            فرانت‌اند ساخته شده و در حال حاضر به بک‌اند و
            دیتابیس متصل نیست.
          </p>

          <p className={styles["auth-form__notice-text"]}>
            بنابراین ورود و ثبت‌نام واقعی و ذخیره اطلاعات
            کاربران در این نسخه امکان‌پذیر نیست.
          </p>
        </div>

        <div className={styles["auth-form__heading"]}>
          <h1 className={styles["auth-form__title"]}>
            {isLogin
              ? "ورود به حساب کاربری"
              : "ایجاد حساب کاربری"}
          </h1>

          <p className={styles["auth-form__description"]}>
            {isLogin
              ? "برای ورود به حساب کاربری اطلاعات زیر را وارد کنید."
              : "برای عضویت در پوشاتک اطلاعات زیر را وارد کنید."}
          </p>
        </div>

        <form
          className={styles["auth-form__form"]}
          onSubmit={handleSubmit}
        >
          {!isLogin && (
            <div className={styles["auth-form__field"]}>
              <label htmlFor="fullName">
                نام و نام خانوادگی
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="نام و نام خانوادگی"
                autoComplete="name"
                minLength={3}
                required
              />
            </div>
          )}

          <div className={styles["auth-form__field"]}>
            <label htmlFor="phone">
              شماره تلفن همراه
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="مثلاً 09123456789"
              autoComplete="tel"
              inputMode="numeric"
              pattern="09[0-9]{9}"
              maxLength={11}
              required
            />
          </div>

          <div className={styles["auth-form__field"]}>
            <label htmlFor="password">
              رمز عبور
            </label>

            <div className={styles["auth-form__password"]}>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="حداقل ۸ کاراکتر"
                autoComplete={
                  isLogin ? "current-password" : "new-password"
                }
                minLength={8}
                required
              />

              <button
                type="button"
                className={styles["auth-form__toggle"]}
                onClick={() => setShowPassword((value) => !value)}
                aria-label={
                  showPassword
                    ? "مخفی کردن رمز عبور"
                    : "نمایش رمز عبور"
                }
              >
                {showPassword ? "مخفی کردن" : "نمایش"}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div className={styles["auth-form__field"]}>
              <label htmlFor="confirmPassword">
                تکرار رمز عبور
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="تکرار رمز عبور"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
          )}

          <button
            type="submit"
            className={styles["auth-form__submit"]}
          >
            {isLogin ? "ورود به حساب" : "ثبت‌نام"}
          </button>

          {message && (
            <p
              className={styles["auth-form__message"]}
              role="status"
              aria-live="polite"
            >
              {message}
            </p>
          )}
        </form>

        <div className={styles["auth-form__switch"]}>
          {isLogin ? (
            <>
              <span>هنوز حساب کاربری ندارید؟</span>
              <Link href="/account/register">
                ثبت‌نام کنید
              </Link>
            </>
          ) : (
            <>
              <span>قبلاً ثبت‌نام کرده‌اید؟</span>
              <Link href="/account/login">
                وارد شوید
              </Link>
            </>
          )}
        </div>

        <Link
          href="/"
          className={styles["auth-form__back"]}
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </section>
  );
}

