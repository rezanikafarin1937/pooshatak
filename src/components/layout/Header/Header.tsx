
import Link from "next/link";

import Container from "@/components/common/Container/Container";
import HeaderActions from "./HeaderActions";
import MainNavigation from "./MainNavigation";
import MobileMenu from "./MobileMenu";

import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.announcement}>
        <Container>
          <p>پوشاتک؛ انتخابی برای سلیقه‌های متفاوت</p>
        </Container>
      </div>

      <Container>
        <div className={styles.main}>
          <div className={styles.mobileMenu}>
            <MobileMenu />
          </div>

          <Link
            href="/"
            className={styles.logo}
            aria-label="پوشاتک، صفحه اصلی"
          >
            <span className={styles.logoText}>پوشاتک</span>
            <span className={styles.logoCaption}>انتخابی برای هر سلیقه</span>
          </Link>

          <form
            action="/search"
            method="get"
            role="search"
            className={styles.search}
          >
            <button type="submit" aria-label="جستجو">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </button>

            <input
              type="search"
              name="q"
              placeholder="دنبال چه چیزی می‌گردید؟"
              aria-label="جستجوی محصولات"
            />
          </form>

          <div className={styles.actions}>
            <HeaderActions />
          </div>
        </div>
      </Container>

      <div className={styles.navigation}>
        <Container>
          <MainNavigation />
        </Container>
      </div>
    </header>
  );
}
