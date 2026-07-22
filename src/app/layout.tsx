import type { Metadata } from "next";
import { Archivo, Fraunces } from "next/font/google";
import { Analytics } from "@/components/layout/Analytics";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd, restaurantJsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sundowner — Bar & Grill, Kimihurura, Kigali",
    template: "%s · Sundowner Kigali",
  },
  description: site.description,
  keywords: [
    "Sundowner Kigali",
    "nyama choma Kigali",
    "bar and grill Kimihurura",
    "Kigali nightlife",
    "goat ribs Kigali",
    "Friday hip-hop Kigali",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Sundowner — Fire. Flavour. After dark.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sundowner — Bar & Grill, Kimihurura, Kigali",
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
      className={`${fraunces.variable} ${archivo.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-semibold focus:text-night"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <CookieConsent />
        <Analytics />
        <JsonLd data={restaurantJsonLd()} />
      </body>
    </html>
  );
}
