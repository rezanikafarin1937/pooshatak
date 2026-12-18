import Link from "next/link";
import styles from "./Footer.module.scss";

const categoryLinks = [
  { id: "women", title: "پوشاک زنانه", href: "/category/women" },
  { id: "men", title: "پوشاک مردانه", href: "/category/men" },
  { id: "kids", title: "پوشاک بچگانه", href: "/category/kids" },
  { id: "shoes", title: "کفش", href: "/category/shoes" },
  { id: "bags", title: "کیف", href: "/category/bags" },
  { id: "accessories", title: "اکسسوری", href: "/category/accessories" },
];

const quickLinks = [
  { id: "home", title: "صفحه اصلی", href: "/" },
  { id: "women", title: "محصولات زنانه", href: "/category/women" },
  { id: "men", title: "محصولات مردانه", href: "/category/men" },
  { id: "kids", title: "محصولات بچگانه", href: "/category/kids" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.footer__main}>
          <div className={styles.footer__brand}>
            <Link
              href="/"
              className={styles.footer__logo}
              aria-label="صفحه اصلی پوشاتک"
            >
              <span className={styles["footer__logo-text"]}>
                پوشاتک
              </span>

              <span
                className={styles["footer__logo-dot"]}
                aria-hidden="true"
              />
            </Link>

            <p className={styles["footer__description"]}>
              پوشاتک، فروشگاه آنلاین پوشاک، کفش، کیف و اکسسوری؛
              مجموعه‌ای متنوع از محصولات زنانه، مردانه و بچگانه
              برای سلیقه‌ها و سبک‌های مختلف خانواده ایرانی.
            </p>
          </div>

          <nav
            className={styles.footer__navigation}
            aria-label="لینک‌های اصلی سایت"
          >
            <h2 className={styles.footer__heading}>
              دسترسی سریع
            </h2>

            <ul className={styles.footer__list}>
              {quickLinks.map((item) => (
                <li
                  key={item.id}
                  className={styles["footer__list-item"]}
                >
                  <Link
                    href={item.href}
                    className={styles.footer__link}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            className={styles.footer__navigation}
            aria-label="دسته‌بندی محصولات پوشاتک"
          >
            <h2 className={styles.footer__heading}>
              دسته‌بندی محصولات
            </h2>

            <ul className={styles.footer__list}>
              {categoryLinks.map((item) => (
                <li
                  key={item.id}
                  className={styles["footer__list-item"]}
                >
                  <Link
                    href={item.href}
                    className={styles.footer__link}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            © {currentYear} پوشاتک؛ تمامی حقوق محفوظ است.
          </p>

          <p className={styles.footer__credit}>
            <span>طراحی و توسعه توسط</span>

            <span className={styles["footer__credit-name"]}>
              رضا نیک‌آفرین
            </span>

            <span
              className={styles["footer__credit-divider"]}
              aria-hidden="true"
            >
              |
            </span>

            <Link
              href="https://rezanikafarin1937.github.io/poyapage/"
              className={styles["footer__credit-link"]}
              target="_blank"
              rel="noopener noreferrer"
            >
              پویا پیج
            </Link>
          </p>

          <Link
            href="/"
            className={styles["footer__back-home"]}
          >
            بازگشت به صفحه اصلی
            <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}










// import Link from "next/link";

// import styles from "./Footer.module.scss";

// const categoryLinks = [
//   { id: "women", title: "پوشاک زنانه", href: "/category/women" },
//   { id: "men", title: "پوشاک مردانه", href: "/category/men" },
//   { id: "kids", title: "پوشاک بچگانه", href: "/category/kids" },
//   { id: "shoes", title: "کفش", href: "/category/shoes" },
//   { id: "bags", title: "کیف", href: "/category/bags" },
//   { id: "accessories", title: "اکسسوری", href: "/category/accessories" },
// ];

// const quickLinks = [
//   { id: "home", title: "صفحه اصلی", href: "/" },
//   { id: "women", title: "محصولات زنانه", href: "/category/women" },
//   { id: "men", title: "محصولات مردانه", href: "/category/men" },
//   { id: "kids", title: "محصولات بچگانه", href: "/category/kids" },
// ];

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className={styles.footer}>
//       <div className={styles["footer__container"]}>
//         <div className={styles["footer__main"]}>
//           <div className={styles["footer__brand"]}>
//             <Link
//               href="/"
//               className={styles["footer__logo"]}
//               aria-label="پوشاتک، صفحه اصلی"
//             >
//               <span className={styles["footer__logo-text"]}>
//                 پوشاتک
//               </span>

//               <span className={styles["footer__logo-dot"]} />
//             </Link>

//             <p className={styles["footer__description"]}>
//               پوشاتک، فضایی برای آشنایی با مجموعه‌ای از پوشاک،
//               کفش، کیف و اکسسوری؛ با انتخاب‌هایی متنوع برای
//               سبک‌ها و سلیقه‌های مختلف.
//             </p>
//           </div>

//           <nav
//             className={styles["footer__navigation"]}
//             aria-label="دسترسی سریع"
//           >
//             <h2 className={styles["footer__heading"]}>
//               دسترسی سریع
//             </h2>

//             <ul className={styles["footer__list"]}>
//               {quickLinks.map((item) => (
//                 <li
//                   key={item.id}
//                   className={styles["footer__list-item"]}
//                 >
//                   <Link
//                     href={item.href}
//                     className={styles["footer__link"]}
//                   >
//                     {item.title}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           <nav
//             className={styles["footer__navigation"]}
//             aria-label="دسته‌بندی محصولات"
//           >
//             <h2 className={styles["footer__heading"]}>
//               دسته‌بندی محصولات
//             </h2>

//             <ul className={styles["footer__list"]}>
//               {categoryLinks.map((item) => (
//                 <li
//                   key={item.id}
//                   className={styles["footer__list-item"]}
//                 >
//                   <Link
//                     href={item.href}
//                     className={styles["footer__link"]}
//                   >
//                     {item.title}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>

//         <div className={styles["footer__bottom"]}>
//           <p className={styles["footer__copyright"]}>
//             © {currentYear} پوشاتک؛ تمامی حقوق محفوظ است.
//           </p>

//           <Link
//             href="/"
//             className={styles["footer__back-home"]}
//           >
//             بازگشت به صفحه اصلی
//             <span aria-hidden="true">↑</span>
//           </Link>
//         </div>
//       </div>
//     </footer>
//   );
// }
