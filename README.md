# Sundowner — Official Website

The website for **Sundowner Bar & Grill**, KG 625 St, Kimihurura, Kigali, Rwanda.
Fire. Flavour. After dark.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**, deployed on
**Vercel**. Phase 2+ adds **Supabase** (Postgres/Auth/Storage/Realtime) with
**Drizzle** ORM.

## Build phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Brand & info site: Home, Menu, Events, Gallery, About, Contact, newsletter stub, SEO/JSON-LD, WhatsApp CTAs. No backend required. | ✅ |
| 2 | Supabase + admin dashboard (menu manager, events, gallery, subscribers), reservations form → DB + WhatsApp | ✅ this repo |
| 3 | QR table ordering (`/order?table=NN`) → kitchen queue. **No online payments** — guests pay in person. | ⏳ |
| 4 | Only on request: WhatsApp API confirmations, loyalty, localization (rw/fr), delivery | — |

## Run locally

```bash
npm install
cp .env.example .env.local   # then edit values as needed
npm run dev                  # http://localhost:3000
```

`npm run build && npm start` for a production build.

## Deploy (Vercel)

1. Push this repo to GitHub/GitLab.
2. In Vercel: **New Project → import the repo**. Framework auto-detects Next.js.
3. Set the environment variables from `.env.example` (at minimum
   `NEXT_PUBLIC_SITE_URL`; add `NEXT_PUBLIC_GA_ID` when analytics is wanted; add
   the Supabase variables to enable the backend — see Phase 2 below).
4. Deploy. Add the custom domain (`sundowner.rw`) in **Settings → Domains**
   when it's registered.

No database is needed for the public site — with the Supabase variables left
blank it runs exactly like Phase 1 (menu from JSON, reservations via WhatsApp,
no admin). Fill them in to enable the backend below.

## Phase 2 — Supabase, admin & reservations

The public site works with **no backend**. Leaving all Supabase variables blank
keeps the Phase 1 behaviour. Filling them in turns on the database, the staff
admin dashboard, reservation storage, and newsletter capture — the app degrades
gracefully either way (`src/lib/data.ts`, `src/db/index.ts`).

### One-time setup

1. **Create a Supabase project** (supabase.com). From **Project Settings → API**
   copy the project URL and `anon` key; from **Database → Connection string**
   copy the pooled *Transaction* URI. From **API** copy the `service_role` key
   (server-only — powers gallery uploads).
2. **Fill `.env.local`** with `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` and
   `DATABASE_URL` (see `.env.example`).
3. **Create the tables** — apply the Drizzle migration:

   ```bash
   npm run db:migrate      # or: npm run db:push  (dev, no migration files)
   ```

4. **Lock down access & storage** — run `supabase/setup.sql` in the Supabase
   SQL editor. It enables RLS on every table (the app reads/writes over the
   direct Postgres connection, which bypasses RLS) and creates the public
   `gallery` storage bucket with staff-only write policies.
5. **Seed from the Phase 1 content** (menu, events, gallery placeholders):

   ```bash
   npm run db:seed
   ```

   Idempotent — menu items upsert by id; events/gallery seed only when empty;
   staff stock toggles survive a re-run.
6. **Create the first staff user** in **Authentication → Users → Add user**
   (strong password). Then disable public sign-ups in
   **Authentication → Providers → Email** so only invited staff can log in.

### Using the admin

Sign in at **`/admin/login`**. The dashboard (`/admin`) lets staff:

- **Menu** — toggle item availability (the out-of-stock fix from customer
  reviews) and edit prices, including the *ask*/to-confirm placeholders.
- **Events** — create / edit / delete events shown on the public site.
- **Gallery** — upload (to Supabase Storage) and remove photos.
- **Reservations** — review requests and set status
  (pending → confirmed / cancelled).
- **Subscribers** — view newsletter signups and export them as CSV.

Every admin route is guarded (`requireAdmin`); with Supabase unconfigured the
dashboard simply redirects to a "not connected" login screen.

### Reservations

The public **`/reservations`** form validates input, saves to the DB as
*pending* when configured, and always returns a pre-filled WhatsApp link so the
guest can confirm instantly — matching how Sundowner works today. **No online
payment is taken** (out of scope for every phase).

## Where things live

```
src/
├─ app/           # routes (App Router) + sitemap/robots/OG image + newsletter API
│  ├─ admin/      # staff dashboard (login, menu, events, gallery, reservations, subscribers)
│  └─ reservations/  # public booking form + server action
├─ components/    # ui/ (Button, Card, MenuRow, …), layout/ (Header, Footer, …), admin/
├─ data/          # menu.json (the menu), events.ts, site.ts (hours, phone, socials)
├─ db/            # Drizzle schema + connection (getDb → null when no DATABASE_URL)
└─ lib/           # data.ts (DB-or-static access), supabase/ (auth clients), validation, i18n
drizzle/          # generated SQL migration (0000_init)
scripts/seed.mjs  # seed the DB from the Phase 1 static content
supabase/setup.sql  # RLS + storage bucket (run in the Supabase SQL editor)
public/images/    # branded SVG placeholders — replace with real photography
```

### Editing common things

- **Menu items & prices** → `src/data/menu.json`. Prices are numbers in RWF;
  `null` means "price unknown" (rendered as *ask*). Set `isAvailable: false`
  to mark an item out of stock (shows a badge and greys the row).
- **Hours / phone / WhatsApp / socials / address** → `src/data/site.ts`.
- **Events** → `src/data/events.ts`.
- **Gallery** → drop real photos into `public/images/gallery/` and update the
  list at the top of `src/app/gallery/page.tsx` (keep meaningful `alt` text).
- **Table count (Phase 3 QR codes)** → `NEXT_PUBLIC_TABLE_COUNT` in env
  (default 30) — one value, used everywhere.

## Prices still to confirm (marked "ask" on the site)

From the printed menu (glare in the photos): Chicken Leg, Chicken Curry,
Vegetable Pizza, Chicken/Beef Pizza, Four Seasons, Hawaii Pizza, Cheese Pizza,
Pizza Takeaway Box, Spaghetti Bolognaise, Domaine Bergeon (white),
Glenlivet / Glenlivet 15 / Glenlivet 18 (bottle), and one gin whose name was
obscured. Update them in `src/data/menu.json`.

## Notes

- **Accessibility**: WCAG 2.1 AA targets — semantic HTML, focus rings, 44px+
  tap targets, alt text, reduced-motion support.
- **SEO**: per-page metadata + Open Graph, `Restaurant` + `Menu` JSON-LD,
  `sitemap.xml`, `robots.txt`.
- **Analytics**: GA4 loads only after cookie-consent acceptance and only if
  `NEXT_PUBLIC_GA_ID` is set.
- **i18n**: UI strings live in `src/lib/i18n/en.ts`; add `rw.ts` / `fr.ts`
  with the same shape when localization starts.
