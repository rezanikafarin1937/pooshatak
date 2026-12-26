import Link from "next/link";

import Container from "@/components/common/Container/Container";
import HeaderActions from "./HeaderActions";
import MainNavigation from "./MainNavigation";
import MobileMenu from "./MobileMenu";
import Navbar from "./Navbar";

import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      {/* Announcement */}
      <div className={styles.announcement}>
        <Container>
          <p>پوشاتک؛ انتخابی برای سلیقه‌های متفاوت</p>
        </Container>
      </div>

      <Container>
        <div className={styles.main}>
          {/* Mobile Menu */}
          <div className={styles.mobileMenu}>
            <MobileMenu />
          </div>

          {/* Website Logo */}
          <Link
            href="/"
            className={styles.logo}
            aria-label="پوشاتک؛ صفحه اصلی فروشگاه"
          >
            <span className={styles.logoText}>پوشاتک</span>

            <span className={styles.logoCaption}>
              انتخابی برای هر سلیقه
            </span>
          </Link>

          {/* Main Navbar */}
          <Navbar />

          {/* Product Search */}
          <form
            action="/search"
            method="get"
            role="search"
            className={styles.search}
            aria-label="جستجو در فروشگاه پوشاتک"
          >
            <button type="submit" aria-label="اجرای جستجو">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </button>

            <input
              type="search"
              name="q"
              placeholder="دنبال چه چیزی می‌گردید؟"
              aria-label="جستجوی محصولات فروشگاه"
              autoComplete="off"
            />
          </form>

          {/* Header Actions */}
          <div className={styles.actions}>
            <HeaderActions />
          </div>
        </div>
      </Container>

      {/* Main Navigation */}
      <nav
        className={styles.navigation}
        aria-label="دسته‌بندی‌های اصلی فروشگاه"
      >
        <Container>
          <MainNavigation />
        </Container>
      </nav>
    </header>
  );
}
