"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.scss";

const headerMenuItems = [
  { id: "home", title: "خانه", href: "/" },
  { id: "products", title: "محصولات", href: "/products/" },
  { id: "articles", title: "مقالات", href: "/articles/" },
  { id: "contact", title: "تماس", href: "/contact/" },
];

const Navbar = () => {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  return (
    <nav className={styles.headerMenu} aria-label="منوی اصلی">
      <ul className={styles.headerMenuList}>
        {headerMenuItems.map((item) => {
          const normalizedHref = item.href.replace(/\/+$/, "") || "/";

          const isActive =
            normalizedHref === "/"
              ? normalizedPath === "/"
              : normalizedPath === normalizedHref ||
                normalizedPath.startsWith(`${normalizedHref}/`);

          return (
            <li key={item.id} className={styles.headerMenuItem}>
              <Link
                href={item.href}
                className={`${styles.headerMenuLink} ${
                  isActive ? styles.headerMenuLinkActive : ""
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
  );
};

export default Navbar;
