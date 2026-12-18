
import styles from "./ShoppingBenefits.module.scss";

const benefits = [
  {
    id: "variety",
    title: "تنوع پوشاک و اکسسوری",
    description:
      "مجموعه‌ای از پوشاک، کفش، کیف و اکسسوری برای انتخاب متناسب با سلیقه شما.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M16 9 24 6l8 3 7 9-7 4v18H16V22l-7-4 7-9Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m16 9 8 9 8-9M24 18v22"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "easy-choice",
    title: "دسته‌بندی منظم محصولات",
    description:
      "محصولات در گروه‌های مشخص قرار گرفته‌اند تا راحت‌تر کالای موردنظر خود را پیدا کنید.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="7" y="7" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <rect x="27" y="7" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <rect x="7" y="27" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <rect x="27" y="27" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    id: "different-styles",
    title: "انتخاب برای موقعیت‌های مختلف",
    description:
      "از پوشاک روزمره و رسمی تا محصولات متناسب با فصل‌ها و سبک‌های گوناگون.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M24 7c-7 0-13 5-13 12 0 5 3 9 7 11v9h12v-9c4-2 7-6 7-11 0-7-6-12-13-12Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 39h10M20 17l4 4 4-4M24 21v10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function ShoppingBenefits() {
  return (
    <section
      className={styles["shopping-benefits"]}
      aria-labelledby="shopping-benefits-title"
    >
      <div className={styles["shopping-benefits__container"]}>
        <header className={styles["shopping-benefits__header"]}>
          <span className={styles["shopping-benefits__eyebrow"]}>
            تجربه انتخاب آسان‌تر
          </span>

          <h2
            id="shopping-benefits-title"
            className={styles["shopping-benefits__title"]}
          >
            چرا پوشاتک؟
          </h2>
        </header>

        <ul className={styles["shopping-benefits__list"]}>
          {benefits.map((benefit) => (
            <li
              key={benefit.id}
              className={styles["shopping-benefits__item"]}
            >
              <div className={styles["shopping-benefits__icon"]}>
                {benefit.icon}
              </div>

              <div className={styles["shopping-benefits__content"]}>
                <h3 className={styles["shopping-benefits__item-title"]}>
                  {benefit.title}
                </h3>

                <p className={styles["shopping-benefits__description"]}>
                  {benefit.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
