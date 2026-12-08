import "server-only";
import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import {
  events as eventsTable,
  galleryImages,
  menuCategories,
  menuItems,
} from "@/db/schema";
import { menu as staticMenu, type Menu, type MenuCategory, type MenuItem } from "@/lib/menu";
import { events as staticEvents, type SundownerEvent } from "@/data/events";
import type { VenueAvailability } from "@/data/venues";

/**
 * Data access layer. Reads from Supabase Postgres when configured (DATABASE_URL set),
 * enriches records with dual-venue metadata and verified client-pitch reconciliations,
 * and falls back cleanly to static data when no DB is configured.
 */

export type GalleryImage = {
  id: string;
  url: string;
  category: string;
  alt: string;
  slotLabel?: string;
  venue?: VenueAvailability;
};

/** Client-pitch editorial photography placeholders (warm-sand #EFE6DA frames). */
export const defaultGallery: GalleryImage[] = [
  {
    id: "venue-01",
    url: "/images/gallery/venue-01.svg",
    alt: "Client Photography Slot — Kimihurura Garden Patio (Wide Angle)",
    slotLabel: "Client Photography Slot — Kimihurura Garden Patio (Wide Angle)",
    category: "Kimihurura Patio",
    venue: "kimihurura",
  },
  {
    id: "food-01",
    url: "/images/gallery/food-01.svg",
    alt: "Client Photography Slot — Signature Nyama Choma Platter (Macro)",
    slotLabel: "Client Photography Slot — Signature Nyama Choma Platter (Macro)",
    category: "Nyama Choma",
    venue: "kimihurura",
  },
  {
    id: "venue-02",
    url: "/images/gallery/venue-02.svg",
    alt: "Client Photography Slot — BK Arena Sports Cafe Concourse",
    slotLabel: "Client Photography Slot — BK Arena Sports Cafe Concourse",
    category: "BK Arena Cafe",
    venue: "bk-arena",
  },
  {
    id: "food-03",
    url: "/images/gallery/food-03.svg",
    alt: "Client Photography Slot — Daily 9,000 RWF Rwandan Lunch Buffet",
    slotLabel: "Client Photography Slot — Daily 9,000 RWF Rwandan Lunch Buffet",
    category: "Daily Buffet",
    venue: "both",
  },
  {
    id: "grill-01",
    url: "/images/gallery/grill-01.svg",
    alt: "Client Photography Slot — Wood-Roasted Goat Ribs Over Open Coals",
    slotLabel: "Client Photography Slot — Wood-Roasted Goat Ribs Over Open Coals",
    category: "The Grill",
    venue: "kimihurura",
  },
  {
    id: "food-02",
    url: "/images/gallery/food-02.svg",
    alt: "Client Photography Slot — Brochettes & Cold Skol on the Terrace",
    slotLabel: "Client Photography Slot — Brochettes & Cold Skol on the Terrace",
    category: "Food & Bar",
    venue: "both",
  },
  {
    id: "grill-02",
    url: "/images/gallery/grill-02.svg",
    alt: "Client Photography Slot — Whole Grilled Tilapia & Fresh Salsa",
    slotLabel: "Client Photography Slot — Whole Grilled Tilapia & Fresh Salsa",
    category: "The Grill",
    venue: "kimihurura",
  },
  {
    id: "night-01",
    url: "/images/gallery/night-01.svg",
    alt: "Client Photography Slot — Friday Hip-Hop Night Atmosphere",
    slotLabel: "Client Photography Slot — Friday Hip-Hop Night Atmosphere",
    category: "After Dark",
    venue: "kimihurura",
  },
  {
    id: "night-02",
    url: "/images/gallery/night-02.svg",
    alt: "Client Photography Slot — Way Back When Saturday DJ Night (DJ Kagz)",
    slotLabel: "Client Photography Slot — Way Back When Saturday DJ Night (DJ Kagz)",
    category: "After Dark",
    venue: "kimihurura",
  },
];

const staticItemById = new Map<string, MenuItem>(
  staticMenu.categories.flatMap((c) => c.items.map((i) => [i.id, i] as const)),
);

const staticCatById = new Map<string, MenuCategory>(
  staticMenu.categories.map((c) => [c.id, c] as const),
);

/** IDs whose pricing/naming were explicitly reconciled in the Master Prompt audit */
const RECONCILED_OVERRIDE_IDS = new Set([
  "lunch-buffet",
  "zingalo-gatogo",
  "boiled-goat-arm",
  "passion-juice",
  "plantain-imizuzu",
]);

/** Full menu, grouped into categories. Enriches DB rows with verified dual-venue metadata. */
export async function getMenu(): Promise<Menu> {
  const db = getDb();
  if (!db) return staticMenu;

  try {
    const [cats, items] = await Promise.all([
      db.select().from(menuCategories).orderBy(asc(menuCategories.sortOrder)),
      db.select().from(menuItems).orderBy(asc(menuItems.sortOrder)),
    ]);

    if (cats.length === 0) return staticMenu;

    const dbCatIds = new Set(cats.map((c) => c.id));
    const mappedCategories: MenuCategory[] = cats.map((c) => {
      const staticCat = staticCatById.get(c.id);
      const catItems = items
        .filter((i) => i.categoryId === c.id && !(c.id === "bites" && i.id === "sharing-platter"))
        .map((i): MenuItem => {
          // Replace legacy "chicken-soup" (6,500) with verified "chicken-sweet-corn-soup" (5,500)
          if (i.id === "chicken-soup") {
            const verifiedSoup = staticItemById.get("chicken-sweet-corn-soup");
            if (verifiedSoup) {
              return { ...verifiedSoup, isAvailable: i.isAvailable };
            }
          }
          const staticMatch = staticItemById.get(i.id);
          if (staticMatch && RECONCILED_OVERRIDE_IDS.has(i.id)) {
            return {
              ...staticMatch,
              isAvailable: i.isAvailable,
            };
          }
          return {
            id: i.id,
            name: i.name,
            description: i.description ?? staticMatch?.description ?? null,
            priceRwf: i.priceRwf,
            variants: i.variants ?? undefined,
            tags: staticMatch?.tags?.length ? staticMatch.tags : i.tags,
            venue: staticMatch?.venue ?? "both",
            isAvailable: i.isAvailable,
          };
        });

      // Merge any newly added verified items missing from an older DB seed
      if (staticCat) {
        const existingIds = new Set(catItems.map((it) => it.id));
        for (const stItem of staticCat.items) {
          if (!existingIds.has(stItem.id)) {
            catItems.push(stItem);
          }
        }
      }

      return {
        id: c.id,
        name: staticCat?.name ?? c.name,
        section: c.section,
        caption: staticCat?.caption ?? c.caption,
        variantLabels: c.variantLabels ?? undefined,
        items: catItems,
      };
    });

    // Insert newly verified categories (e.g., Weekly Specials) if not yet seeded in DB
    for (const stCat of staticMenu.categories) {
      if (!dbCatIds.has(stCat.id)) {
        mappedCategories.push(stCat);
      }
    }

    // Order food categories with Buffet & Specialties up front matching staticMenu
    const orderIndex = new Map(staticMenu.categories.map((c, idx) => [c.id, idx]));
    mappedCategories.sort(
      (a, b) => (orderIndex.get(a.id) ?? 999) - (orderIndex.get(b.id) ?? 999),
    );

    return {
      currency: staticMenu.currency,
      sourceNote: staticMenu.sourceNote,
      categories: mappedCategories,
    };
  } catch {
    return staticMenu;
  }
}

/** Signature items for the Home page highlights. */
export async function getSignatureItems(): Promise<MenuItem[]> {
  const menu = await getMenu();
  const preferredOrder = [
    "lunch-buffet",
    "nyama-choma-leg",
    "nyama-choma-ribs-half",
    "sharing-platter",
    "fried-goat-ribs",
    "grilled-whole-chicken",
    "grilled-tilapia",
    "full-goat",
  ];
  const allSigs = menu.categories
    .flatMap((c) => c.items)
    .filter((i) => i.tags.includes("signature"));

  return allSigs.sort((a, b) => {
    const ia = preferredOrder.indexOf(a.id);
    const ib = preferredOrder.indexOf(b.id);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return 0;
  });
}

/** Events. Enriches DB rows and merges new dual-venue recurring highlights if missing. */
export async function getEvents(): Promise<SundownerEvent[]> {
  const db = getDb();
  if (!db) return staticEvents;

  try {
    const rows = await db.select().from(eventsTable).orderBy(asc(eventsTable.sortOrder));
    if (rows.length === 0) return staticEvents;

    // If DB only contains the 3 initial Phase 1 seed placeholders, serve the upgraded dual-venue lineup
    const titles = new Set(rows.map((r) => r.title));
    const isUnmodifiedPhase1Seed =
      rows.length === 3 &&
      titles.has("Friday Hip-Hop Night") &&
      titles.has("Live Music Through the Week");

    if (isUnmodifiedPhase1Seed) {
      return staticEvents;
    }

    const mapped: SundownerEvent[] = rows.map((r) => {
      const staticMatch = staticEvents.find(
        (se) => se.id === r.id || se.title.toLowerCase() === r.title.toLowerCase(),
      );
      return {
        id: r.id,
        title: r.title,
        datetime: r.datetime ? r.datetime.toISOString() : null,
        schedule: r.schedule,
        description: r.description,
        imageUrl: r.imageUrl,
        isRecurring: r.isRecurring,
        venue: staticMatch?.venue ?? "kimihurura",
        photoSlotLabel: staticMatch?.photoSlotLabel,
      };
    });

    return mapped;
  } catch {
    return staticEvents;
  }
}

/** Gallery images. Maps default SVG placeholder slots to refined client-pitch labels. */
export async function getGalleryImages(): Promise<GalleryImage[]> {
  const db = getDb();
  if (!db) return defaultGallery;

  try {
    const rows = await db
      .select()
      .from(galleryImages)
      .orderBy(asc(galleryImages.sortOrder));
    if (rows.length === 0) return defaultGallery;

    // If all rows still point to the initial /images/gallery/*.svg placeholders, return upgraded editorial slots
    const allSvgPlaceholders = rows.every((r) => r.url.endsWith(".svg"));
    if (allSvgPlaceholders) {
      return defaultGallery;
    }

    const byUrl = new Map(defaultGallery.map((g) => [g.url, g]));
    return rows.map((r) => {
      const match = byUrl.get(r.url);
      return {
        id: r.id,
        url: r.url,
        category: match?.category ?? r.category,
        alt: match?.alt ?? r.alt,
        slotLabel: match?.slotLabel,
        venue: match?.venue ?? "both",
      };
    });
  } catch {
    return defaultGallery;
  }
}
