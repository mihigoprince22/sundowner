# Sundowner — Official Website

The website for **Sundowner Bar & Grill**, KG 625 St, Kimihurura, Kigali, Rwanda.
Fire. Flavour. After dark.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**, deployed on
**Vercel**. Phase 2+ adds **Supabase** (Postgres/Auth/Storage/Realtime) with
**Drizzle** ORM.

## Build phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Brand & info site: Home, Menu, Events, Gallery, About, Contact, newsletter stub, SEO/JSON-LD, WhatsApp CTAs. No backend required. | ✅ this repo |
| 2 | Supabase + admin dashboard (menu manager, events, gallery, subscribers), reservations | ⏳ |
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
   `NEXT_PUBLIC_SITE_URL`; add `NEXT_PUBLIC_GA_ID` when analytics is wanted).
4. Deploy. Add the custom domain (`sundowner.rw`) in **Settings → Domains**
   when it's registered.

No database is needed for Phase 1 — the site is fully static/serverless.

## Where things live

```
src/
├─ app/           # routes (App Router) + sitemap/robots/OG image + newsletter API stub
├─ components/    # ui/ (Button, Card, MenuRow, …), layout/ (Header, Footer, …)
├─ data/          # menu.json (the menu), events.ts, site.ts (hours, phone, socials)
└─ lib/           # menu helpers, i18n dictionary (en — rw/fr ready to add)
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
