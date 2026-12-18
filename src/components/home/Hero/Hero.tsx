
import Image from "next/image";
import Link from "next/link";

import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            پوشاتک؛ انتخابی برای هر سلیقه
          </span>

          <h1 id="hero-title" className={styles.title}>
            استایل دلخواهت را
            <span> اینجا پیدا کن</span>
          </h1>

          <p className={styles.description}>
            مجموعه‌ای متنوع از پوشاک، کفش و اکسسوری برای
            سلیقه‌های مختلف؛ با انتخابی راحت و خریدی مطمئن.
          </p>

          <div className={styles.actions}>
            <Link href="/category/women" className={styles.primaryButton}>
              مشاهده محصولات
            </Link>

            <Link href="/category/men" className={styles.secondaryButton}>
              محصولات مردانه
            </Link>
          </div>

          <div className={styles.note}>
            <span className={styles.noteLine} />
            <span>تازه‌ترین انتخاب‌ها برای استایل تو</span>
          </div>
        </div>

        <div className={styles.visual}>
          <Image
            src="/images/hero/hero-fashion.webp"
            alt="مجموعه‌ای از پوشاک و استایل روز پوشاتک"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            className={styles.image}
          />

          <div className={styles.imageLabel}>
            <span>POOSHATAK</span>
            <span>Style for everyone</span>
          </div>
        </div>
      </div>
    </section>
  );
}
