import type { Metadata } from "next";
import AuthForm from "../components/AuthForm";

const SITE_URL = "https://pooshatak.ir";

export const metadata: Metadata = {
  title: "ورود به حساب کاربری | پوشاتک",
  description:
    "ورود به حساب کاربری پوشاتک؛ برای دسترسی به امکانات حساب کاربری و خرید آسان‌تر از فروشگاه پوشاک پوشاتک.",
  alternates: {
    canonical: `${SITE_URL}/account/login`,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "ورود به حساب کاربری | پوشاتک",
    description: "ورود به حساب کاربری فروشگاه پوشاک پوشاتک.",
    url: `${SITE_URL}/account/login`,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ورود به حساب کاربری | پوشاتک",
    description: "ورود به حساب کاربری فروشگاه پوشاک پوشاتک.",
  },
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}