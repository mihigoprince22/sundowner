/**
 * Seed the Sundowner database from the Phase 1 static data.
 * Idempotent: menu upserts by id; events/gallery seed only when empty.
 *
 * Run (Node 20.9+):
 *   node --env-file=.env.local scripts/seed.mjs
 * (DATABASE_URL must point at your Supabase Postgres connection.)
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import postgres from "postgres";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("DATABASE_URL is not set. Run with: node --env-file=.env.local scripts/seed.mjs");
  process.exit(1);
}

const menu = JSON.parse(readFileSync(join(root, "src/data/menu.json"), "utf8"));

// Events + gallery mirror src/data/events.ts and src/lib/data.ts defaults.
const events = [
  { title: "Friday Hip-Hop Night", datetime: null, schedule: "Every Friday · from 9 PM till late", description: "The one that made the name. The grill keeps going, the DJ takes over, and the floor fills up. Friday. Hip-hop. Goat ribs. You know the move.", image_url: "/images/events/friday-hiphop.svg", is_recurring: true, sort_order: 0 },
  { title: "Lunch Buffet — 9,000 RWF", datetime: null, schedule: "Every day · from midday until it's gone", description: "The famous midday spread. Rice, stews, sauces, greens and more — help yourself, then go back for seconds. The best-value lunch in Kimihurura.", image_url: "/images/events/lunch-buffet.svg", is_recurring: true, sort_order: 1 },
  { title: "Live Music Through the Week", datetime: null, schedule: "Weeknights · from sundown", description: "Cold beers, plates off the grill, and live music as the sky turns gold. Golden hour hits different here.", image_url: "/images/events/live-music.svg", is_recurring: true, sort_order: 2 },
];

const gallery = [
  { url: "/images/gallery/grill-01.svg", alt: "Goat ribs on the open grill", category: "The grill", sort_order: 0 },
  { url: "/images/gallery/food-01.svg", alt: "Nyama choma platter for sharing", category: "Food", sort_order: 1 },
  { url: "/images/gallery/night-01.svg", alt: "The dance floor on a Friday night", category: "After dark", sort_order: 2 },
  { url: "/images/gallery/venue-01.svg", alt: "Open-air seating at dusk", category: "The venue", sort_order: 3 },
  { url: "/images/gallery/food-02.svg", alt: "Brochettes and cold beer", category: "Food", sort_order: 4 },
  { url: "/images/gallery/night-02.svg", alt: "DJ and full floor after midnight", category: "After dark", sort_order: 5 },
  { url: "/images/gallery/grill-02.svg", alt: "Whole tilapia over the coals", category: "The grill", sort_order: 6 },
  { url: "/images/gallery/venue-02.svg", alt: "Golden-hour drinks on the terrace", category: "The venue", sort_order: 7 },
  { url: "/images/gallery/food-03.svg", alt: "The lunch buffet spread", category: "Food", sort_order: 8 },
];

const sql = postgres(DATABASE_URL, { prepare: false, max: 1 });

try {
  let catN = 0;
  let itemN = 0;

  for (const [ci, cat] of menu.categories.entries()) {
    await sql`
      insert into menu_categories (id, name, section, caption, variant_labels, sort_order)
      values (${cat.id}, ${cat.name}, ${cat.section}, ${cat.caption ?? null},
              ${cat.variantLabels ?? null}, ${ci})
      on conflict (id) do update set
        name = excluded.name, section = excluded.section,
        caption = excluded.caption, variant_labels = excluded.variant_labels,
        sort_order = excluded.sort_order
    `;
    catN++;

    for (const [ii, item] of cat.items.entries()) {
      await sql`
        insert into menu_items
          (id, category_id, name, description, price_rwf, variants, tags, is_available, image_url, sort_order)
        values
          (${item.id}, ${cat.id}, ${item.name}, ${item.description ?? null},
           ${item.priceRwf ?? null}, ${item.variants ? sql.json(item.variants) : null},
           ${item.tags ?? []}, ${item.isAvailable ?? true}, ${item.imageUrl ?? null}, ${ii})
        on conflict (id) do update set
          category_id = excluded.category_id, name = excluded.name,
          description = excluded.description, price_rwf = excluded.price_rwf,
          variants = excluded.variants, tags = excluded.tags,
          image_url = excluded.image_url, sort_order = excluded.sort_order
      `;
      // NB: is_available is intentionally NOT overwritten on re-seed so staff
      // stock toggles survive a re-run.
      itemN++;
    }
  }

  const [{ count: evCount }] = await sql`select count(*)::int from events`;
  if (evCount === 0) {
    for (const e of events) {
      await sql`
        insert into events (title, datetime, schedule, description, image_url, is_recurring, sort_order)
        values (${e.title}, ${e.datetime}, ${e.schedule}, ${e.description}, ${e.image_url}, ${e.is_recurring}, ${e.sort_order})
      `;
    }
  }

  const [{ count: gCount }] = await sql`select count(*)::int from gallery_images`;
  if (gCount === 0) {
    for (const g of gallery) {
      await sql`
        insert into gallery_images (url, alt, category, sort_order)
        values (${g.url}, ${g.alt}, ${g.category}, ${g.sort_order})
      `;
    }
  }

  console.log(`Seeded ${catN} categories, ${itemN} items. Events: ${evCount === 0 ? events.length : "kept"}. Gallery: ${gCount === 0 ? gallery.length : "kept"}.`);
} catch (err) {
  console.error("Seed failed:", err);
  process.exitCode = 1;
} finally {
  await sql.end();
}
