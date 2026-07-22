"use client";

import { useMemo, useState } from "react";
import { MenuRow } from "@/components/ui/MenuRow";
import { menu } from "@/lib/menu";
import { en } from "@/lib/i18n/en";

type SectionFilter = "all" | "food" | "drinks";

const filters: { id: SectionFilter; label: string }[] = [
  { id: "all", label: en.menu.all },
  { id: "food", label: en.menu.food },
  { id: "drinks", label: en.menu.drinks },
];

/**
 * Client-side menu browser: Food/Drinks filter plus a category jump bar.
 * Doubles as the QR-scan menu, so it is built to be fast on mid-range
 * Android — no images, one small JSON payload, semantic HTML.
 */
export function MenuBrowser() {
  const [section, setSection] = useState<SectionFilter>("all");

  const categories = useMemo(
    () =>
      section === "all"
        ? menu.categories
        : menu.categories.filter((c) => c.section === section),
    [section],
  );

  return (
    <div>
      {/* Section filter */}
      <div
        role="tablist"
        aria-label="Menu section"
        className="sticky top-16 z-30 -mx-5 border-b border-line bg-night/95 px-5 py-3 backdrop-blur"
      >
        <div className="mx-auto flex max-w-4xl gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={section === f.id}
              onClick={() => setSection(f.id)}
              className={`min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition-colors sm:flex-none sm:px-6 ${
                section === f.id
                  ? "bg-gold text-night"
                  : "border border-line text-cream-2 hover:border-gold hover:text-gold-lt"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {/* Category jump bar */}
        <nav
          aria-label="Menu categories"
          className="mx-auto mt-3 flex max-w-4xl gap-4 overflow-x-auto pb-1 text-sm"
        >
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="whitespace-nowrap font-semibold text-smoke hover:text-gold-lt"
            >
              {c.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Categories */}
      <div className="mx-auto mt-10 grid max-w-4xl gap-x-12 gap-y-10 md:grid-cols-2">
        {categories.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            aria-labelledby={`${cat.id}-heading`}
            className="scroll-mt-40 break-inside-avoid"
          >
            <h2
              id={`${cat.id}-heading`}
              className="flex items-center gap-3 font-display text-2xl font-semibold text-gold after:h-px after:flex-1 after:bg-line after:content-['']"
            >
              {cat.name}
            </h2>
            {cat.caption && (
              <p className="mt-1 text-xs italic text-smoke">{cat.caption}</p>
            )}
            <div className="mt-3">
              {cat.items.map((item) => (
                <MenuRow key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mx-auto mt-14 max-w-4xl border-t border-line pt-6 text-center text-xs text-smoke">
        {en.menu.pricesNote} Prices marked{" "}
        <em className="font-semibold text-terra">ask</em> are being confirmed —
        your waiter has the latest. Menu subject to change.
      </p>
    </div>
  );
}
