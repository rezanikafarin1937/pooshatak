import type { Metadata } from "next";

import CartPageClient from "./CartPageClient";

const SITE_URL = "https://pooshatak.ir";

export const metadata: Metadata = {
  title: "سبد خرید | پوشاتک",
  description:
    "سبد خرید پوشاتک؛ محصولات انتخاب‌شده خود را مشاهده کنید، تعداد آن‌ها را تغییر دهید و مبلغ سفارش خود را بررسی کنید.",
  keywords: [
    "سبد خرید پوشاتک",
    "خرید پوشاک",
    "خرید لباس",
    "خرید کفش",
    "خرید کیف و اکسسوری",
  ],
  alternates: {
    canonical: `${SITE_URL}/cart`,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "سبد خرید | پوشاتک",
    description:
      "محصولات انتخاب‌شده شما در سبد خرید پوشاتک.",
    url: `${SITE_URL}/cart`,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "سبد خرید | پوشاتک",
    description:
      "محصولات انتخاب‌شده خود را در سبد خرید پوشاتک مشاهده کنید.",
  },
};

export default function CartPage() {
  return <CartPageClient />;
}
