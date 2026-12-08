"use client";

import { useState } from "react";
import { EditorialMediaFrame } from "@/components/ui/EditorialMediaFrame";
import type { GalleryImage } from "@/lib/data";

type Filter = "all" | "kimihurura" | "bk-arena" | "after-dark";

export function GalleryGridClient({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = images.filter((img) => {
    if (filter === "all") return true;
    if (filter === "after-dark") {
      return img.category.toLowerCase().includes("after dark");
    }
    if (filter === "bk-arena") {
      return img.venue === "bk-arena" || img.venue === "both";
    }
    return img.venue !== "bk-arena";
  });

  return (
    <div>
      <div
        role="group"
        aria-label="Filter gallery frames"
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
      >
        {[
          { id: "all" as const, label: "All Curated Frames" },
          { id: "kimihurura" as const, label: "Kimihurura Patio & Grill" },
          { id: "bk-arena" as const, label: "BK Arena Sports Cafe" },
          { id: "after-dark" as const, label: "After Dark & DJ Nights" },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.id)}
              className={`min-h-10 cursor-pointer rounded-full px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-2 border-espresso bg-amber text-after-dark"
                  : "border border-border-warm bg-sand/75 text-espresso hover:border-amber"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((img) => {
          const isNight = img.category.toLowerCase().includes("after dark");
          return (
            <li key={img.id} className="group">
              <EditorialMediaFrame
                src={img.url}
                alt={img.alt}
                slotLabel={img.slotLabel ?? img.alt}
                category={img.category}
                tone={isNight ? "dark" : "sand"}
                aspectClassName="aspect-square"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
