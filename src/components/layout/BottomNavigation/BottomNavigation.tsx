
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./BottomNavigation.module.scss";

const navigationItems = [
  { label: "خانه", href: "/", icon: "home" },
  { label: "محصولات", href: "/products/", icon: "products" },
  { label: "دسته‌ها", href: "/category/", icon: "categories" },
  { label: "مقاله‌ها", href: "/articles/", icon: "articles" },
  { label: "تماس", href: "/contact/", icon: "contact" },
] as const;

type IconName = (typeof navigationItems)[number]["icon"];

function NavigationIcon({ name }: { name: IconName }) {
  const commonProps = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "home":
      return (
        <svg {...commonProps}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      );

    case "products":
      return (
        <svg {...commonProps}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 8 9 5 9-5" />
          <path d="M3 8v9l9 5 9-5V8" />
          <path d="M12 13v9" />
        </svg>
      );

    case "categories":
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );

    case "articles":
      return (
        <svg {...commonProps}>
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M4 4.5v17" />
          <path d="M8 7h8" />
          <path d="M8 11h8" />
          <path d="M8 15h5" />
        </svg>
      );

    case "contact":
      return (
        <svg {...commonProps}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.06 10.9a16 16 0 0 0 4.04 4.04l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
  }
}

export default function BottomNavigation() {
  const pathname = usePathname();

  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  return (
    <nav
      className={styles["bottom-navigation"]}
      aria-label="ناوبری اصلی موبایل"
    >
      <ul className={styles["bottom-navigation__list"]}>
        {navigationItems.map((item) => {
          const normalizedHref = item.href.replace(/\/+$/, "") || "/";

          const isActive =
            normalizedHref === "/"
              ? normalizedPath === "/"
              : normalizedPath === normalizedHref ||
                normalizedPath.startsWith(`${normalizedHref}/`);

          return (
            <li
              className={styles["bottom-navigation__item"]}
              key={item.href}
            >
              <Link
                href={item.href}
                className={`${styles["bottom-navigation__link"]} ${
                  isActive ? styles["bottom-navigation__link--active"] : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles["bottom-navigation__icon"]}>
                  <NavigationIcon name={item.icon} />
                </span>

                <span className={styles["bottom-navigation__label"]}>
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
