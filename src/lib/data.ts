import "server-only";
import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { events as eventsTable, galleryImages, menuCategories, menuItems } from "@/db/schema";
import { menu as staticMenu, type Menu, type MenuItem } from "@/lib/menu";
import { events as staticEvents, type SundownerEvent } from "@/data/events";

/**
 * Data access layer. Every getter reads from the database when it is
 * configured (DATABASE_URL set) and otherwise returns the Phase 1 static
 * data, so the site works identically with or without a backend.
 */

export type GalleryImage = {
  id: string;
  url: string;
  category: string;
  alt: string;
};

/** Default gallery (branded placeholders) — fallback when the DB is empty. */
export const defaultGallery: GalleryImage[] = [
  { id: "grill-01", url: "/images/gallery/grill-01.svg", alt: "Goat ribs on the open grill", category: "The grill" },
  { id: "food-01", url: "/images/gallery/food-01.svg", alt: "Nyama choma platter for sharing", category: "Food" },
  { id: "night-01", url: "/images/gallery/night-01.svg", alt: "The dance floor on a Friday night", category: "After dark" },
  { id: "venue-01", url: "/images/gallery/venue-01.svg", alt: "Open-air seating at dusk", category: "The venue" },
  { id: "food-02", url: "/images/gallery/food-02.svg", alt: "Brochettes and cold beer", category: "Food" },
  { id: "night-02", url: "/images/gallery/night-02.svg", alt: "DJ and full floor after midnight", category: "After dark" },
  { id: "grill-02", url: "/images/gallery/grill-02.svg", alt: "Whole tilapia over the coals", category: "The grill" },
  { id: "venue-02", url: "/images/gallery/venue-02.svg", alt: "Golden-hour drinks on the terrace", category: "The venue" },
  { id: "food-03", url: "/images/gallery/food-03.svg", alt: "The lunch buffet spread", category: "Food" },
];

/** Full menu, grouped into categories. DB when configured, else menu.json. */
export async function getMenu(): Promise<Menu> {
  const db = getDb();
  if (!db) return staticMenu;

  const [cats, items] = await Promise.all([
    db.select().from(menuCategories).orderBy(asc(menuCategories.sortOrder)),
    db.select().from(menuItems).orderBy(asc(menuItems.sortOrder)),
  ]);

  if (cats.length === 0) return staticMenu;

  return {
    currency: staticMenu.currency,
    sourceNote: staticMenu.sourceNote,
    categories: cats.map((c) => ({
      id: c.id,
      name: c.name,
      section: c.section,
      caption: c.caption,
      variantLabels: c.variantLabels ?? undefined,
      items: items
        .filter((i) => i.categoryId === c.id)
        .map(
          (i): MenuItem => ({
            id: i.id,
            name: i.name,
            description: i.description,
            priceRwf: i.priceRwf,
            variants: i.variants ?? undefined,
            tags: i.tags,
            isAvailable: i.isAvailable,
          }),
        ),
    })),
  };
}

/** Signature items for the Home page highlights. */
export async function getSignatureItems(): Promise<MenuItem[]> {
  const menu = await getMenu();
  return menu.categories
    .flatMap((c) => c.items)
    .filter((i) => i.tags.includes("signature"));
}

/** Events. DB when configured, else the static list. */
export async function getEvents(): Promise<SundownerEvent[]> {
  const db = getDb();
  if (!db) return staticEvents;

  const rows = await db.select().from(eventsTable).orderBy(asc(eventsTable.sortOrder));
  if (rows.length === 0) return staticEvents;

  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    datetime: r.datetime ? r.datetime.toISOString() : null,
    schedule: r.schedule,
    description: r.description,
    imageUrl: r.imageUrl,
    isRecurring: r.isRecurring,
  }));
}

/** Gallery images. DB when configured, else branded placeholders. */
export async function getGalleryImages(): Promise<GalleryImage[]> {
  const db = getDb();
  if (!db) return defaultGallery;

  const rows = await db.select().from(galleryImages).orderBy(asc(galleryImages.sortOrder));
  if (rows.length === 0) return defaultGallery;

  return rows.map((r) => ({ id: r.id, url: r.url, category: r.category, alt: r.alt }));
}
