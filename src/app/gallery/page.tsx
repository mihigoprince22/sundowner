import type { Metadata } from "next";
import { GalleryGridClient } from "@/components/GalleryGridClient";
import { getGalleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery — Kimihurura Patio, Nyama Choma & BK Arena",
  description:
    "Visual gallery across Sundowner Restaurant in Kimihurura and Sundowner Sports Cafe at BK Arena — garden patio dining, wood-roasted Nyama Choma, daily buffet, and weekend DJ nights.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className="bg-ivory pb-20">
      <header className="header-sunlit border-b border-border-warm px-5 pb-14 pt-14 text-center sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Editorial Media Suite
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-6xl">
          Two venues, one <em className="font-normal italic text-ember">spirit</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[56ch] text-base leading-[1.55] text-muted">
          Curated shot-intention frames across our Kimihurura garden grill and
          BK Arena concourse cafe — ready for official client photography drop-in.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-14">
        <GalleryGridClient images={images} />
      </div>
    </div>
  );
}
