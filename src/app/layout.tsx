import type { Metadata, Viewport } from "next";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import BottomNavigation from "@/components/layout/BottomNavigation/BottomNavigation";
import { CartProvider } from "@/context/CartContext";

import "@/app/globals.scss";

const SITE_NAME = "پوشاتک";

const SITE_URL = "https://pooshatak.ir";

const SITE_DESCRIPTION =
  "پوشاتک، فروشگاه آنلاین پوشاک زنانه، مردانه و بچگانه، کفش، کیف و اکسسوری؛ مجموعه‌ای متنوع از محصولات با سبک‌های متناسب با سلیقه خانواده ایرانی.";

const DEFAULT_TITLE = "پوشاتک | خرید آنلاین پوشاک، کفش، کیف و اکسسوری";

const OG_IMAGE = "/images/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: DEFAULT_TITLE,
    template: "%s | پوشاتک",
  },

  description: SITE_DESCRIPTION,

  keywords: [
    "پوشاتک",
    "فروشگاه آنلاین پوشاک",
    "خرید آنلاین لباس",
    "خرید لباس زنانه",
    "خرید لباس مردانه",
    "خرید لباس بچگانه",
    "پوشاک زنانه",
    "پوشاک مردانه",
    "پوشاک بچگانه",
    "خرید کفش",
    "خرید کیف",
    "خرید اکسسوری",
    "کیف و کفش",
    "مد و پوشاک",
    "فروشگاه لباس",
  ],

  applicationName: SITE_NAME,

  authors: [
    {
      name: "رضا نیک آفرین",
    },
  ],

  creator: SITE_NAME,
  publisher: SITE_NAME,

  category: "shopping",

  referrer: "origin-when-cross-origin",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_NAME,
    url: "/",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "پوشاتک؛ فروشگاه آنلاین پوشاک و اکسسوری",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // پس از دریافت کد تأیید گوگل، این بخش را فعال کن:
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE",
  // },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f1e8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <CartProvider>
          <Header />

          <main id="main-content" className="site-main">
            {children}
          </main>

          <Footer />

          <BottomNavigation />
        </CartProvider>
      </body>
    </html>
  );
}
