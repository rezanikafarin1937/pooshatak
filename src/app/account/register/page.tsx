import type { Metadata } from "next";
import AuthForm from "../components/AuthForm";

const SITE_URL = "https://pooshatak.ir";

export const metadata: Metadata = {
  title: "ثبت‌نام | ایجاد حساب کاربری در پوشاتک",
  description:
    "در فروشگاه پوشاتک حساب کاربری بسازید و برای خرید پوشاک، کفش و اکسسوری آماده شوید.",
  alternates: {
    canonical: `${SITE_URL}/account/register`,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "ثبت‌نام در پوشاتک",
    description:
      "ایجاد حساب کاربری در فروشگاه اینترنتی پوشاک پوشاتک.",
    url: `${SITE_URL}/account/register`,
    siteName: "پوشاتک",
    locale: "fa_IR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ثبت‌نام در پوشاتک",
    description: "ایجاد حساب کاربری در فروشگاه پوشاک پوشاتک.",
  },
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}