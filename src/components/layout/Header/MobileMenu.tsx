"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavigationGroup } from "@/types/navigation";
import { navigationItems } from "@/data/navigation";
import styles from "./MobileMenu.module.scss";

type NavigationTreeProps = {
  items: NavigationGroup[];
  onNavigate: () => void;
};

function NavigationTree({
  items,
  onNavigate,
}: NavigationTreeProps) {
  return (
    <>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          {item.children?.length ? (
            <details>
              <summary>{item.title}</summary>

              <ul className={styles.subList}>
                <li>
                  <Link href={item.href} onClick={onNavigate}>
                    مشاهده همه {item.title}
                  </Link>
                </li>

                <NavigationTree
                  items={item.children}
                  onNavigate={onNavigate}
                />
              </ul>
            </details>
          ) : (
            <Link href={item.href} onClick={onNavigate}>
              {item.title}
            </Link>
          )}
        </li>
      ))}
    </>
  );
}

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
  };

  // مدیریت Escape، فوکوس و اسکرول پس‌زمینه
  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusableElements = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
      );

      const elements = Array.from(focusableElements).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          !element.closest("[hidden]")
      );

      if (elements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleKeyDown);

      toggleRef.current?.focus();
    };
  }, [isOpen]);

  // بستن منو پس از تغییر مسیر
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "mobile-navigation" : undefined}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className={styles.overlay}>
          <button
            type="button"
            className={styles.backdrop}
            onClick={closeMenu}
            aria-label="بستن منو"
            tabIndex={-1}
          />

          <aside
            ref={panelRef}
            id="mobile-navigation"
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-navigation-title"
            tabIndex={-1}
            dir="rtl"
          >
            <div className={styles.panelHeader}>
              <h2 id="mobile-navigation-title">
                دسته‌بندی محصولات
              </h2>

              <button
                ref={closeRef}
                type="button"
                onClick={closeMenu}
                aria-label="بستن منو"
                className={styles.closeButton}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <form
              action="/search"
              method="get"
              role="search"
              className={styles.search}
            >
              <input
                type="search"
                name="q"
                placeholder="جستجوی محصولات..."
                aria-label="جستجوی محصولات"
              />

              <button type="submit" aria-label="جستجو">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4.5 4.5" />
                </svg>
              </button>
            </form>

            <nav aria-label="دسته‌بندی‌های فروشگاه">
              <ul className={styles.list}>
                <NavigationTree
                  items={navigationItems}
                  onNavigate={closeMenu}
                />
              </ul>
            </nav>

            <div className={styles.accountLinks}>
              <Link href="/account" onClick={closeMenu}>
                حساب کاربری
              </Link>

              <Link href="/cart" onClick={closeMenu}>
                سبد خرید
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}