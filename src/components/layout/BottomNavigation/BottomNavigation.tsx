
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./BottomNavigation.module.scss";

const navigationItems = [
  {
    label: "خانه",
    href: "/",
    icon: "home",
  },
  {
    label: "دسته‌ها",
    href: "/category",
    icon: "categories",
  },
  {
    label: "جستجو",
    href: "/search",
    icon: "search",
  },
  {
    label: "سبد خرید",
    href: "/cart",
    icon: "cart",
  },
  {
    label: "حساب من",
    href: "/account",
    icon: "user",
  },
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

    case "categories":
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );

    case "search":
      return (
        <svg {...commonProps}>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
      );

    case "cart":
      return (
        <svg {...commonProps}>
          <path d="M3 3h2l2.2 12.2a2 2 0 0 0 2 1.7h8.9a2 2 0 0 0 2-1.6L22 8H6" />
          <circle cx="10" cy="21" r="1" />
          <circle cx="18" cy="21" r="1" />
        </svg>
      );

    case "user":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      );
  }
}

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className={styles.bottomNavigation} aria-label="ناوبری اصلی موبایل">
      <ul className={styles.list}>
        {navigationItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <li className={styles.item} key={item.href}>
              <Link
                href={item.href}
                className={`${styles.link} ${
                  isActive ? styles.active : ""
                }`}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles.icon}>
                  <NavigationIcon name={item.icon} />
                </span>

                <span className={styles.label}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
