import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import { BUSINESS, SITE_URL, businessJsonLd, ldJson } from "./lib/site";
import { serviceList } from "./lib/services";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  preload: false,
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#172554",
  width: "device-width",
  initialScale: 1,
};

// NOTE: no `alternates.canonical` here on purpose — a canonical in the root
// layout is inherited by every page that doesn't override it, which pointed
// /about, /services, /gallery and /contact at the homepage.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pest Control Services in Mumbai | RemovePest – 24/7",
    template: "%s | RemovePest",
  },
  description:
    "Pest control in Mumbai, Thane & Navi Mumbai: cockroach, termite, bed bug, rodent & mosquito control. Free inspection, 24/7. Call +91-94203 00006.",
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name, url: SITE_URL }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: "Pest Control",
  formatDetection: { telephone: true, email: true, address: true },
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
  openGraph: {
    siteName: BUSINESS.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/hero/og.jpg", width: 1200, height: 630, alt: "RemovePest — professional pest control services in Mumbai" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hero/og.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo.png",
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Mumbai",
    "geo.position": `${BUSINESS.geo.latitude};${BUSINESS.geo.longitude}`,
    ICBM: `${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}`,
  },
  verification: {
    google: "YTRGfuhoQONpT-huBkGhrjXjoVX38-WG0953Vj4IZpY",
  },
};

const jsonLd = businessJsonLd(serviceList);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={ldJson(jsonLd)}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-900">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-yellow-400 text-blue-950 font-bold px-4 py-2 rounded z-[9999]">Skip to main content</a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
