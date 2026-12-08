/**
 * Seed the Sundowner database from the verified dual-venue static data.
 * Idempotent: menu upserts by id; events/gallery seed only when empty.
 *
 * Run (Node 20.9+):
 *   node --env-file=.env.local scripts/seed.mjs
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

const events = [
  {
    title: "Daily Rwandan Lunch Buffet — 9,000 RWF",
    datetime: null,
    schedule: "Every Day · 12:00 PM – 3:30 PM",
    description:
      "Kigali's beloved midday spread: traditional Rwandan & East African dishes, stews, plantains, greens, salads, and vegetarian-friendly options. Outside Catering also available.",
    image_url: "/images/events/lunch-buffet.svg",
    is_recurring: true,
    sort_order: 0,
  },
  {
    title: "Friday Hip-Hop Night",
    datetime: null,
    schedule: "Every Friday · 9:00 PM – 1:00 AM",
    description:
      "Wood-roasted Nyama Choma off the grill, signature cocktails on the Kimihurura patio, and Kigali's finest hip-hop selectors after dark.",
    image_url: "/images/events/friday-hiphop.svg",
    is_recurring: true,
    sort_order: 1,
  },
  {
    title: "Way Back When Saturdays with DJ Kagz",
    datetime: null,
    schedule: "Every Saturday · 8:30 PM – 1:00 AM",
    description:
      "Timeless R&B, Soul, 90s/2000s throwbacks, and Old School Classics curated by DJ Kagz under the warm lights of the Kimihurura garden.",
    image_url: "/images/events/live-music.svg",
    is_recurring: true,
    sort_order: 2,
  },
  {
    title: "Live Sports & BK Arena Event Hospitality",
    datetime: null,
    schedule: "Daily & Arena Event Days · BK Arena, Remera",
    description:
      "Multiscreen live sports broadcasts alongside pre-show and post-game dining for BAL championships, Giants of Africa, concerts, and conferences.",
    image_url: "/images/gallery/venue-02.svg",
    is_recurring: true,
    sort_order: 3,
  },
];

const gallery = [
  { url: "/images/gallery/venue-01.svg", alt: "Client Photography Slot — Kimihurura Garden Patio (Wide Angle)", category: "Kimihurura Patio", sort_order: 0 },
  { url: "/images/gallery/food-01.svg", alt: "Client Photography Slot — Signature Nyama Choma Platter (Macro)", category: "Nyama Choma", sort_order: 1 },
  { url: "/images/gallery/venue-02.svg", alt: "Client Photography Slot — BK Arena Sports Cafe Concourse", category: "BK Arena Cafe", sort_order: 2 },
  { url: "/images/gallery/food-03.svg", alt: "Client Photography Slot — Daily 9,000 RWF Rwandan Lunch Buffet", category: "Daily Buffet", sort_order: 3 },
  { url: "/images/gallery/grill-01.svg", alt: "Client Photography Slot — Wood-Roasted Goat Ribs Over Open Coals", category: "The Grill", sort_order: 4 },
  { url: "/images/gallery/food-02.svg", alt: "Client Photography Slot — Brochettes & Cold Skol on the Terrace", category: "Food & Bar", sort_order: 5 },
  { url: "/images/gallery/grill-02.svg", alt: "Client Photography Slot — Whole Grilled Tilapia & Fresh Salsa", category: "The Grill", sort_order: 6 },
  { url: "/images/gallery/night-01.svg", alt: "Client Photography Slot — Friday Hip-Hop Night Atmosphere", category: "After Dark", sort_order: 7 },
  { url: "/images/gallery/night-02.svg", alt: "Client Photography Slot — Way Back When Saturday DJ Night (DJ Kagz)", category: "After Dark", sort_order: 8 },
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
