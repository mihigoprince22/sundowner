import type { Metadata } from "next";
import { HomePreOrderButton } from "@/components/HomePreOrderButton";
import { JsonLd, menuJsonLd } from "@/components/JsonLd";
import { MenuBrowser } from "@/components/MenuBrowser";
import { VenueSwitcher } from "@/components/VenueContext";
import { getMenu } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu — 9,000 RWF Buffet, Nyama Choma & Bar",
  description:
    "Explore Sundowner's verified menu across Kimihurura & BK Arena: daily 9,000 RWF Rwandan lunch buffet, wood-roasted Nyama Choma, soups, brochettes, pizzas, Stinger cocktails, and cold beers. Prices in RWF.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage() {
  const menu = await getMenu();
  return (
    <div className="bg-ivory px-5 pb-20">
      <header className="header-sunlit -mx-5 border-b border-border-warm px-5 pb-12 pt-14 text-center sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Food &amp; Bar · Verified Prices in RWF
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-6xl">
          The Sundowner <em className="font-normal italic text-ember">Menu</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[56ch] text-base leading-[1.55] text-muted">
          From our 9,000 RWF daily Rwandan lunch buffet and Kenyan-style
          wood-roasted Nyama Choma to fresh passion juice and evening cocktails.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <VenueSwitcher size="sm" />
          <HomePreOrderButton />
        </div>
      </header>

      <MenuBrowser menu={menu} />
      <JsonLd data={menuJsonLd(menu)} />
    </div>
  );
}
