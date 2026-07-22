import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "The fire, the flavour, the crowd — scenes from Sundowner Bar & Grill in Kimihurura, Kigali.",
  alternates: { canonical: "/gallery" },
};

/**
 * Placeholder gallery. Every image below is a branded placeholder waiting for
 * real photography (golden hour, firelight, full tables — see the brand
 * guidelines). Swap the files in /public/images/gallery and update alts.
 */
const images = [
  { src: "/images/gallery/grill-01.svg", alt: "Placeholder: goat ribs on the open grill", category: "The grill" },
  { src: "/images/gallery/food-01.svg", alt: "Placeholder: nyama choma platter for sharing", category: "Food" },
  { src: "/images/gallery/night-01.svg", alt: "Placeholder: the dance floor on a Friday night", category: "After dark" },
  { src: "/images/gallery/venue-01.svg", alt: "Placeholder: open-air seating at dusk", category: "The venue" },
  { src: "/images/gallery/food-02.svg", alt: "Placeholder: brochettes and cold beer", category: "Food" },
  { src: "/images/gallery/night-02.svg", alt: "Placeholder: DJ and full floor after midnight", category: "After dark" },
  { src: "/images/gallery/grill-02.svg", alt: "Placeholder: whole tilapia over the coals", category: "The grill" },
  { src: "/images/gallery/venue-02.svg", alt: "Placeholder: golden-hour drinks on the terrace", category: "The venue" },
  { src: "/images/gallery/food-03.svg", alt: "Placeholder: the lunch buffet spread", category: "Food" },
];

export default function GalleryPage() {
  return (
    <div className="pb-24">
      <header className="hero-glow border-b border-line px-5 pb-14 pt-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          Gallery
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          Real crowd, real <em className="italic text-gold-lt">joy</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-cream-2/85">
          Placeholder frames for now — the real shots (steam off the grill, full
          tables, golden hour) are on the way.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-16">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {images.map((img) => (
            <li key={img.src} className="group relative overflow-hidden rounded-2xl">
              <div className="relative aspect-square">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="absolute bottom-2 left-2 rounded-full bg-night/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur">
                {img.category}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
