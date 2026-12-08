"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePreOrder } from "@/components/PreOrderModal";
import { MenuRow } from "@/components/ui/MenuRow";
import { useVenue } from "@/components/VenueContext";
import type { VenueId } from "@/data/venues";
import type { Menu, MenuCategory, MenuItem } from "@/lib/menu";
import { en } from "@/lib/i18n/en";

type SectionFilter = "all" | "food" | "drinks";
type VenueFilter = "all" | VenueId;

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

function matchesVenue(item: MenuItem, vf: VenueFilter): boolean {
  if (vf === "all") return true;
  const itemVenue = item.venue ?? "both";
  return itemVenue === "both" || itemVenue === vf;
}

/**
 * Dual-Venue Menu Browser with fixed unclipped horizontal category chip scroller,
 * CSS @property scroll-driven edge fades (+ IntersectionObserver fallback),
 * live search, venue availability filter, and instant WhatsApp Pre-Order triggers.
 */
export function MenuBrowser({ menu }: { menu: Menu }) {
  const { venueId, setVenueId } = useVenue();
  const { openPreOrder, totalCount } = usePreOrder();
  const [section, setSection] = useState<SectionFilter>("all");
  const [venueFilter, setVenueFilter] = useState<VenueFilter>("all");
  const [signaturesOnly, setSignaturesOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const q = query.trim().toLowerCase();

  function selectVenueFilter(next: VenueFilter) {
    setVenueFilter(next);
    if (next === "kimihurura" || next === "bk-arena") {
      setVenueId(next);
    }
  }

  const categories = useMemo<MenuCategory[]>(() => {
    return menu.categories
      .filter((c) => section === "all" || c.section === section)
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (i) =>
            matchesVenue(i, venueFilter) &&
            (!signaturesOnly || i.tags.includes("signature")) &&
            matchesQuery(i, q),
        ),
      }))
      .filter((c) => c.items.length > 0);
  }, [menu, section, venueFilter, signaturesOnly, q]);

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
      { rootMargin: "-210px 0px -68% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  // Keep active chip scrolled cleanly into view without scrolling the page.
  useEffect(() => {
    if (!activeCat || !navRef.current) return;
    const pill = navRef.current.querySelector<HTMLElement>(
      `[data-cat="${activeCat}"]`,
    );
    pill?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeCat]);

  // IntersectionObserver fallback for horizontal edge fades in browsers without scroll-driven animations.
  useEffect(() => {
    const scroller = navRef.current;
    if (!scroller) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()")
    ) {
      return;
    }
    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? "more-start" : "more-end",
            intersectionRatio < 1,
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: "2px" },
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, [categories, q]);

  function nudgeCategoryScroll(delta: number) {
    navRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div>
      {/* Sticky controls: Search + Venue & Section filters + Unclipped Category Jump Bar */}
      <div className="sticky top-[4.5rem] z-30 -mx-5 border-b border-border-warm bg-ivory/95 px-5 py-3.5 backdrop-blur">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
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
                className="min-h-11 w-full rounded-full border border-border-strong bg-sand/55 pl-10 pr-4 text-sm text-espresso placeholder:text-muted/75 focus:border-amber focus:bg-ivory"
              />
            </div>

            {/* Section filters (with shape + underline indicator, not color alone) */}
            <div
              role="group"
              aria-label="Filter menu section"
              className="flex flex-wrap items-center gap-1.5"
            >
              {sectionFilters.map((f) => {
                const selected = section === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSection(f.id)}
                    className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      selected
                        ? "border-2 border-espresso bg-amber text-after-dark"
                        : "border border-border-strong bg-ivory text-espresso hover:border-amber"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}

              <button
                type="button"
                aria-pressed={signaturesOnly}
                onClick={() => setSignaturesOnly((v) => !v)}
                className={`min-h-10 cursor-pointer whitespace-nowrap rounded-full px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  signaturesOnly
                    ? "border-2 border-espresso bg-amber text-after-dark"
                    : "border border-border-strong bg-ivory text-espresso hover:border-amber"
                }`}
              >
                ★ {en.menu.signature}
              </button>
            </div>
          </div>

          {/* Venue Availability Filter Row + Pre-Order Shortcut */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Filter by Sundowner venue"
              className="flex flex-wrap items-center gap-1.5"
            >
              <span className="mr-1 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-muted">
                Venue:
              </span>
              {[
                { id: "all" as const, label: "All Venues" },
                { id: "kimihurura" as const, label: "Kimihurura Flagship" },
                { id: "bk-arena" as const, label: "BK Arena Sports Cafe" },
              ].map((vf) => {
                const active = venueFilter === vf.id;
                return (
                  <button
                    key={vf.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectVenueFilter(vf.id)}
                    className={`min-h-8 cursor-pointer rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "bg-espresso text-ivory"
                        : "border border-border-warm bg-sand/70 text-muted hover:border-amber hover:text-espresso"
                    }`}
                  >
                    {vf.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openPreOrder()}
              className="cursor-pointer text-xs font-semibold text-ember underline-offset-4 hover:underline"
            >
              {totalCount > 0
                ? `View WhatsApp Pre-Order (${totalCount}) →`
                : `Pre-order for ${venueId === "bk-arena" ? "BK Arena" : "Kimihurura"} →`}
            </button>
          </div>

          {/* Horizontal Category Jump Nav — Fixed padding & flex-none so Pasta / trailing chips NEVER clip */}
          {!q && categories.length > 1 && (
            <div className="mt-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => nudgeCategoryScroll(-220)}
                aria-label="Scroll categories left"
                className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-sand/70 text-espresso hover:border-amber md:inline-flex"
              >
                ‹
              </button>

              <nav
                ref={navRef}
                aria-label="Menu categories"
                className="scroll-fade-x flex min-w-0 flex-1 items-center gap-2 px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {categories.map((c) => {
                  const isCurrent = activeCat === c.id;
                  return (
                    <a
                      key={c.id}
                      href={`#${c.id}`}
                      data-cat={c.id}
                      className={`flex-none shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        isCurrent
                          ? "border-espresso bg-amber text-after-dark shadow-2xs"
                          : "border-border-warm bg-sand/65 text-espresso hover:border-amber hover:bg-sand"
                      }`}
                    >
                      {c.name}
                    </a>
                  );
                })}
                {/* Trailing spacer ensures the final chip ("Pasta" / "Tequila / Shots") never sits flush against a clip edge */}
                <span aria-hidden="true" className="w-3 flex-none shrink-0" />
              </nav>

              <button
                type="button"
                onClick={() => nudgeCategoryScroll(220)}
                aria-label="Scroll categories right"
                className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-sand/70 text-espresso hover:border-amber md:inline-flex"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Result count while filtering */}
      {(q || signaturesOnly || venueFilter !== "all") && (
        <p
          className="mx-auto mt-6 max-w-5xl text-sm text-muted"
          aria-live="polite"
        >
          {totalItems === 0
            ? en.menu.noResults
            : `Showing ${totalItems} ${totalItems === 1 ? "dish or drink" : "dishes & drinks"}${
                q ? ` matching “${query.trim()}”` : ""
              }`}
        </p>
      )}

      {/* Categories — Warm Sunlit Ivory cards with hairline dividers */}
      <div className="mx-auto mt-8 max-w-5xl">
        {categories.length === 0 ? (
          <div className="rounded-2xl border border-border-warm bg-sand/50 py-16 text-center">
            <p className="font-display text-2xl italic text-espresso">
              {en.menu.noResults}
            </p>
            <p className="mt-2 text-sm text-muted">{en.menu.noResultsHint}</p>
          </div>
        ) : (
          <div className="space-y-10">
            {categories.map((cat) => (
              <section
                key={cat.id}
                id={cat.id}
                aria-labelledby={`${cat.id}-heading`}
                className="scroll-mt-56 rounded-2xl border border-border-warm bg-ivory p-5 shadow-[0_1px_2px_rgba(74,28,14,0.03)] sm:p-7"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2
                    id={`${cat.id}-heading`}
                    className="font-display text-2xl font-bold tracking-[-0.02em] text-espresso"
                  >
                    {cat.name}
                  </h2>
                  <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-semibold text-muted">
                    {cat.items.length}
                  </span>
                  <span
                    className="h-px flex-1 bg-border-warm"
                    aria-hidden="true"
                  />
                </div>
                {cat.caption && (
                  <p className="mt-1.5 text-xs italic leading-[1.55] text-muted">
                    {cat.caption}
                  </p>
                )}
                <div className="mt-3 divide-y divide-border-warm/70">
                  {cat.items.map((item) => (
                    <MenuRow
                      key={item.id}
                      item={item}
                      categoryName={cat.name}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <p className="mx-auto mt-14 max-w-5xl border-t border-border-warm pt-6 text-center text-xs leading-[1.55] text-muted">
        {en.menu.pricesNote} Items marked{" "}
        <em className="font-semibold text-ember">ask</em> are confirmed directly
        with your server at the table. Outside catering &amp; group platters
        available via WhatsApp (+250 787 395 868).
      </p>
    </div>
  );
}
