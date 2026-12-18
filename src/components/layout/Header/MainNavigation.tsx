
import Link from "next/link";
import { navigationItems } from "@/data/navigation";

import styles from "./MainNavigation.module.scss";

export default function MainNavigation() {
  return (
    <nav className={styles.navigation} aria-label="دسته‌بندی محصولات">
      <ul className={styles.list}>
        {navigationItems.map((item) => (
          <li className={styles.item} key={item.id}>
            <Link href={item.href} className={styles.link}>
              {item.title}

              {item.children && (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m7 10 5 5 5-5" />
                </svg>
              )}
            </Link>

            {item.children && (
              <ul className={styles.dropdown}>
                {item.children.map((child) => (
                  <li key={child.id}>
                    <Link href={child.href}>
                      {child.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
