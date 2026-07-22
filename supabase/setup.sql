-- ─────────────────────────────────────────────────────────────────────────
-- Sundowner — Supabase setup (run AFTER applying the Drizzle migration)
-- Run this in the Supabase SQL editor.
--
-- The app reads/writes data through a direct Postgres connection (Drizzle),
-- which bypasses RLS. Nothing uses the anon PostgREST API for table data, so
-- we enable RLS with NO public policies — locking the tables down to anon and
-- authenticated PostgREST callers while the app keeps working via Drizzle.
-- ─────────────────────────────────────────────────────────────────────────

alter table public.menu_categories enable row level security;
alter table public.menu_items      enable row level security;
alter table public.events          enable row level security;
alter table public.reservations    enable row level security;
alter table public.subscribers     enable row level security;
alter table public.gallery_images  enable row level security;

-- ── Storage: public bucket for gallery images ────────────────────────────
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

-- Anyone may READ gallery objects (they're shown on the public site).
drop policy if exists "gallery public read" on storage.objects;
create policy "gallery public read"
  on storage.objects for select
  using (bucket_id = 'gallery');

-- Only signed-in staff may upload / delete. (Uploads in the app use the
-- service-role key, which bypasses this; the policy is defence in depth.)
drop policy if exists "gallery staff write" on storage.objects;
create policy "gallery staff write"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'gallery');

drop policy if exists "gallery staff delete" on storage.objects;
create policy "gallery staff delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'gallery');

-- ── Create the first staff user ──────────────────────────────────────────
-- Do this in the dashboard: Authentication → Users → "Add user"
-- (set a strong password). Any authenticated user can access the admin.
-- Disable public sign-ups in Authentication → Providers → Email so only
-- invited staff can log in.
