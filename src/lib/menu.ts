import {
  verifiedMenu,
  type Menu,
  type MenuCategory,
  type MenuItem,
  type MenuVariant,
} from "@/data/menu";

export type { Menu, MenuCategory, MenuItem, MenuVariant };

export const menu: Menu = verifiedMenu;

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
