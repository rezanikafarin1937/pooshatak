
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Container from "@/components/common/Container/Container";
import HeaderActions from "./HeaderActions";
import MainNavigation from "./MainNavigation";
import MobileMenu from "./MobileMenu";

import styles from "./Header.module.scss";

const headerMenuItems = [
  { id: "home", title: "خانه", href: "/" },
  { id: "products", title: "محصولات", href: "/category/" },
  { id: "articles", title: "مقالات", href: "/articles/" },
  { id: "contact", title: "تماس", href: "/contact/" },
];

export default function Header() {
  const pathname = usePathname();

  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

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
            <span className={styles.logoCaption}>
              انتخابی برای هر سلیقه
            </span>
          </Link>

          {/* منوی افقی هدر */}
          <nav
            className={styles.headerMenu}
            aria-label="منوی اصلی"
          >
            <ul className={styles.headerMenuList}>
              {headerMenuItems.map((item) => {
                const normalizedHref =
                  item.href.replace(/\/+$/, "") || "/";

                const isActive =
                  normalizedHref === "/"
                    ? normalizedPath === "/"
                    : normalizedPath === normalizedHref ||
                      normalizedPath.startsWith(
                        `${normalizedHref}/`
                      );

                return (
                  <li
                    key={item.id}
                    className={styles.headerMenuItem}
                  >
                    <Link
                      href={item.href}
                      className={`${styles.headerMenuLink} ${
                        isActive
                          ? styles.headerMenuLinkActive
                          : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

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


