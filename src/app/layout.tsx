import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/layout/Analytics";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd, restaurantJsonLd } from "@/components/JsonLd";
import { PreOrderProvider } from "@/components/PreOrderModal";
import { VenueProvider } from "@/components/VenueContext";
import { site } from "@/data/site";
import "./globals.css";

const libreBaskerville = localFont({
  src: [
    {
      path: "./fonts/libre-baskerville-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/libre-baskerville-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/libre-baskerville-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-libre-baskerville",
  display: "swap",
  fallback: ["Lora", "EB Garamond", "Georgia", "serif"],
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-plus-jakarta",
  display: "swap",
  fallback: ["Montserrat", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Sundowner — Restaurant (Kimihurura) & Sports Cafe (BK Arena) · Kigali",
    template: "%s · Sundowner Kigali",
  },
  description: site.description,
  keywords: [
    "Sundowner Kigali",
    "Sundowner Restaurant Kimihurura",
    "Sundowner Sports Cafe BK Arena",
    "nyama choma Kigali",
    "lunch buffet Kigali",
    "outside catering Kigali",
    "Way Back When DJ Kagz",
    "Friday hip-hop Kigali",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Sundowner — Where Good Friends Meet · Kimihurura & BK Arena",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sundowner — Restaurant & Sports Cafe, Kigali",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${libreBaskerville.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-espresso antialiased">
        <VenueProvider>
          <PreOrderProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-amber focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-after-dark"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <CookieConsent />
            <Footer />
            <WhatsAppFloat />
            <Analytics />
            <JsonLd data={restaurantJsonLd()} />
          </PreOrderProvider>
        </VenueProvider>
      </body>
    </html>
  );
}
