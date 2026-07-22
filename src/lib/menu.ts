import menuData from "@/data/menu.json";

export type MenuVariant = {
  label: string;
  priceRwf: number | null;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  /** null = price unknown (obscured in the printed menu) — shown as "ask". */
  priceRwf: number | null;
  variants?: MenuVariant[];
  tags: string[];
  isAvailable: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  section: "food" | "drinks";
  caption: string | null;
  variantLabels?: string[];
  items: MenuItem[];
};

export type Menu = {
  currency: string;
  sourceNote: string;
  categories: MenuCategory[];
};

export const menu = menuData as Menu;

export const foodCategories = menu.categories.filter((c) => c.section === "food");
export const drinkCategories = menu.categories.filter((c) => c.section === "drinks");

/** "12000" -> "12,000" */
export function formatRwf(price: number | null): string {
  if (price === null) return "—";
  return new Intl.NumberFormat("en-US").format(price);
}

/** Items flagged as signatures, for the Home page highlights. */
export const signatureItems = menu.categories
  .flatMap((c) => c.items)
  .filter((i) => i.tags.includes("signature"));

/** Items whose price is still unknown (XXX in the printed menu). */
export const placeholderPriceItems = menu.categories.flatMap((c) =>
  c.items
    .filter(
      (i) =>
        i.priceRwf === null &&
        (!i.variants || i.variants.some((v) => v.priceRwf === null)),
    )
    .map((i) => ({ category: c.name, item: i })),
);
