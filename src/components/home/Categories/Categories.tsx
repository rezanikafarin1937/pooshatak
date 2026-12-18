
import Image from "next/image";
import Link from "next/link";

import styles from "./Categories.module.scss";

const categories = [
  {
    id: "women",
    title: "پوشاک زنانه",
    description: "انتخاب‌هایی برای استایل خاص و روزمره",
    href: "/category/women",
    image: "/images/categories/women.webp",
    alt: "مجموعه پوشاک زنانه",
  },
  {
    id: "men",
    title: "پوشاک مردانه",
    description: "ترکیبی از سادگی، کیفیت و جذابیت",
    href: "/category/men",
    image: "/images/categories/men.webp",
    alt: "مجموعه پوشاک مردانه",
  },
  {
    id: "kids",
    title: "پوشاک بچگانه",
    description: "لباس‌های زیبا و راحت برای کودکان",
    href: "/category/kids",
    image: "/images/categories/kids.webp",
    alt: "مجموعه پوشاک بچگانه",
  },
  {
    id: "shoes",
    title: "کفش",
    description: "راحتی و زیبایی در هر قدم",
    href: "/category/shoes",
    image: "/images/categories/shoes.webp",
    alt: "مجموعه کفش‌های زنانه و مردانه",
  },
  {
    id: "bags",
    title: "کیف",
    description: "همراهی کاربردی برای هر استایل",
    href: "/category/bags",
    image: "/images/categories/bags.webp",
    alt: "مجموعه کیف‌های متنوع",
  },
  {
    id: "accessories",
    title: "اکسسوری",
    description: "جزئیاتی که استایل شما را کامل می‌کنند",
    href: "/category/accessories",
    image: "/images/categories/accessories.webp",
    alt: "مجموعه اکسسوری و لوازم جانبی",
  },
];

export default function Categories() {
  return (
    <section
      className={styles.categories}
      aria-labelledby="categories-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              دنیای متنوع پوشاتک
            </span>

            <h2 id="categories-title" className={styles.title}>
              دسته‌بندی‌های فروشگاه
            </h2>

            <p className={styles.description}>
              از پوشاک و کفش تا اکسسوری؛ انتخاب‌های متنوع برای
              سلیقه‌ها و استایل‌های مختلف.
            </p>
          </div>

          <Link
            href="/category"
            className={styles.allCategories}
          >
            مشاهده همه دسته‌بندی‌ها
            <span aria-hidden="true">←</span>
          </Link>
        </header>

        <div className={styles.grid}>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className={styles.card}
              aria-label={`مشاهده ${category.title}`}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(max-width: 576px) 50vw, (max-width: 992px) 33vw, 25vw"
                  className={styles.image}
                />

                <div className={styles.overlay} />

                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>
                    {category.title}
                  </h3>

                  <p className={styles.cardDescription}>
                    {category.description}
                  </p>

                  <span className={styles.cardArrow} aria-hidden="true">
                    ←
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
