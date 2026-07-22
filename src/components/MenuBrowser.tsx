"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MenuRow } from "@/components/ui/MenuRow";
import type { Menu, MenuCategory, MenuItem } from "@/lib/menu";
import { en } from "@/lib/i18n/en";

type SectionFilter = "all" | "food" | "drinks";

const sectionFilters: { id: SectionFilter; label: string }[] = [
  { id: "all", label: en.menu.all },
  { id: "food", label: en.menu.food },
  { id: "drinks", label: en.menu.drinks },
];

function matchesQuery(item: MenuItem, q: string): boolean {
  if (!q) return true;
  const haystack = `${item.name} ${item.description ?? ""}`.toLowerCase();
  return haystack.includes(q);
}

/**
 * Menu browser and QR-scan menu. Live search + Food/Drinks + Signatures
 * filters narrow a single, readable column of category sections; a sticky
 * pill nav jumps between categories and highlights the one in view.
 * Built to stay fast on mid-range Android — one small JSON payload, no images.
 */
export function MenuBrowser({ menu }: { menu: Menu }) {
  const [section, setSection] = useState<SectionFilter>("all");
  const [signaturesOnly, setSignaturesOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const q = query.trim().toLowerCase();

  // Filter categories -> only those with at least one visible item.
  const categories = useMemo<MenuCategory[]>(() => {
    return menu.categories
      .filter((c) => section === "all" || c.section === section)
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (i) =>
            (!signaturesOnly || i.tags.includes("signature")) && matchesQuery(i, q),
        ),
      }))
      .filter((c) => c.items.length > 0);
  }, [menu, section, signaturesOnly, q]);

  const totalItems = useMemo(
    () => categories.reduce((n, c) => n + c.items.length, 0),
    [categories],
  );

  // Scrollspy: highlight the category currently near the top of the viewport.
  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveCat(visible[0].target.id);
      },
      // Trigger band just below the sticky controls.
      { rootMargin: "-180px 0px -70% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  // Keep the active pill scrolled into view within the nav strip.
  useEffect(() => {
    if (!activeCat || !navRef.current) return;
    const pill = navRef.current.querySelector<HTMLElement>(
      `[data-cat="${activeCat}"]`,
    );
    pill?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [activeCat]);

  return (
    <div>
      {/* Sticky controls: search + section tabs + signatures + category nav */}
      <div className="sticky top-16 z-30 -mx-5 border-b border-line bg-night/95 px-5 py-3 backdrop-blur">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-smoke"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" strokeLinecap="round" />
              </svg>
              <label htmlFor="menu-search" className="sr-only">
                {en.menu.searchLabel}
              </label>
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={en.menu.searchPlaceholder}
                className="min-h-11 w-full rounded-full border border-line bg-char pl-10 pr-4 text-sm text-cream placeholder:text-smoke focus:border-gold"
              />
            </div>

            {/* Section tabs */}
            <div role="tablist" aria-label="Menu section" className="flex gap-2">
              {sectionFilters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={section === f.id}
                  onClick={() => setSection(f.id)}
                  className={`min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition-colors sm:flex-none ${
                    section === f.id
                      ? "bg-gold text-night"
                      : "border border-line text-cream-2 hover:border-gold hover:text-gold-lt"
                  }`}
                >
                  {f.label}
                </button>
              ))}
              <button
                aria-pressed={signaturesOnly}
                onClick={() => setSignaturesOnly((v) => !v)}
                className={`min-h-11 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                  signaturesOnly
                    ? "bg-gold text-night"
                    : "border border-line text-cream-2 hover:border-gold hover:text-gold-lt"
                }`}
              >
                ★ {en.menu.signature}
              </button>
            </div>
          </div>

          {/* Category jump nav (hidden while searching) */}
          {!q && categories.length > 1 && (
            <nav
              ref={navRef}
              aria-label="Menu categories"
              className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  data-cat={c.id}
                  className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activeCat === c.id
                      ? "border-gold bg-gold/10 text-gold-lt"
                      : "border-line text-smoke hover:border-gold/50 hover:text-cream-2"
                  }`}
                >
                  {c.name}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Result count while filtering */}
      {(q || signaturesOnly) && (
        <p className="mx-auto mt-6 max-w-4xl text-sm text-smoke" aria-live="polite">
          {totalItems === 0
            ? en.menu.noResults
            : `${totalItems} ${totalItems === 1 ? "item" : "items"}${
                q ? ` matching “${query.trim()}”` : ""
              }`}
        </p>
      )}

      {/* Categories — single readable column */}
      <div className="mx-auto mt-6 max-w-4xl">
        {categories.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl italic text-gold-lt">
              {en.menu.noResults}
            </p>
            <p className="mt-2 text-sm text-smoke">{en.menu.noResultsHint}</p>
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((cat) => (
              <section
                key={cat.id}
                id={cat.id}
                aria-labelledby={`${cat.id}-heading`}
                className="scroll-mt-48"
              >
                <div className="flex items-baseline gap-3">
                  <h2
                    id={`${cat.id}-heading`}
                    className="font-display text-2xl font-semibold text-gold"
                  >
                    {cat.name}
                  </h2>
                  <span className="text-xs font-semibold text-smoke">
                    {cat.items.length}
                  </span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                {cat.caption && (
                  <p className="mt-1.5 text-xs italic text-smoke">{cat.caption}</p>
                )}
                <div className="mt-3 divide-y divide-line/60">
                  {cat.items.map((item) => (
                    <MenuRow key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <p className="mx-auto mt-14 max-w-4xl border-t border-line pt-6 text-center text-xs text-smoke">
        {en.menu.pricesNote} Prices marked{" "}
        <em className="font-semibold text-terra">ask</em> are being confirmed —
        your waiter has the latest. Menu subject to change.
      </p>
    </div>
  );
}
