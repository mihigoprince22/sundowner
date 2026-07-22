import type { Metadata } from "next";
import { JsonLd, menuJsonLd } from "@/components/JsonLd";
import { MenuBrowser } from "@/components/MenuBrowser";
import { getMenu } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu — Nyama Choma, Grill, Bar",
  description:
    "The full Sundowner menu: legendary nyama choma and grill specialties, pizzas, brochettes, cocktails, beers and more. Prices in RWF. Kimihurura, Kigali.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage() {
  const menu = await getMenu();
  return (
    <div className="px-5 pb-24">
      <header className="hero-glow -mx-5 border-b border-line px-5 pb-10 pt-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          Food &amp; Drinks · Prices in RWF
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          The <em className="italic text-gold-lt">Menu</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-cream-2/85">
          From the grill that made the name to the last cocktail of the night.
          Scan, browse, and when you&apos;re ready — wave a waiter or hit WhatsApp.
        </p>
      </header>

      <MenuBrowser menu={menu} />
      <JsonLd data={menuJsonLd(menu)} />
    </div>
  );
}
