import Image from "next/image";
import { SunMark } from "./SunMark";

/**
 * Refined Warm Patio Sand (#EFE6DA) Editorial Media Frame for Client Pitching.
 * - If `src` is a real client photograph (.jpg/.jpeg/.png/.webp/.avif), renders Next `<Image />`.
 * - If `src` is omitted or points to a `.svg` placeholder slot, renders an intentional,
 *   editorial #EFE6DA frame with #E2D5C5 border, subtle 6-block sunburst watermark, and shot-intention caption.
 */
export function EditorialMediaFrame({
  src,
  alt,
  slotLabel,
  category,
  aspectClassName = "aspect-[4/3]",
  tone = "sand",
  className = "",
}: {
  src?: string | null;
  alt: string;
  slotLabel?: string;
  category?: string;
  aspectClassName?: string;
  tone?: "sand" | "dark";
  className?: string;
}) {
  const isRealPhoto =
    Boolean(src) && !src!.toLowerCase().endsWith(".svg");

  if (isRealPhoto && src) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-border-warm bg-sand ${aspectClassName} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const isDark = tone === "dark";
  const label = slotLabel ?? alt;

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 ${aspectClassName} ${
        isDark
          ? "border-ivory/15 bg-[#2D1A12] text-ivory"
          : "border-border-warm bg-sand text-espresso"
      } ${className}`}
    >
      {/* Subtle inner editorial mat frame & ambient golden-hour glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2.5 rounded-xl border ${
          isDark ? "border-ivory/10" : "border-border-warm/90"
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, #E69124 0%, transparent 70%)",
        }}
      />

      {/* Top row: Category pill + minimalist camera/frame icon */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${
            isDark
              ? "border-ivory/20 bg-ivory/10 text-amber"
              : "border-border-strong/70 bg-ivory/80 text-ember"
          }`}
        >
          {category ?? "Official Photo Slot"}
        </span>

        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${isDark ? "text-ivory/45" : "text-muted/65"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path
            d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.38a1.5 1.5 0 0 0 1.25-.67l.64-.96A1.5 1.5 0 0 1 11.02 3.7h1.96a1.5 1.5 0 0 1 1.25.67l.64.96a1.5 1.5 0 0 0 1.25.67h1.38A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12.5" r="3.2" />
        </svg>
      </div>

      {/* Center watermark: Official 6-block sunburst mark */}
      <div
        aria-hidden="true"
        className="relative z-10 my-auto flex items-center justify-center py-2"
      >
        <SunMark
          className={`h-12 w-auto transition-transform duration-300 group-hover:scale-105 ${
            isDark ? "opacity-35" : "opacity-30"
          }`}
        />
      </div>

      {/* Bottom editorial shot-intention caption */}
      <div className="relative z-10">
        <p
          className={`font-display text-sm font-bold leading-snug tracking-[-0.01em] sm:text-[0.95rem] ${
            isDark ? "text-ivory" : "text-espresso"
          }`}
        >
          {label}
        </p>
        <p
          className={`mt-1 text-[0.65rem] font-medium uppercase tracking-[0.15em] ${
            isDark ? "text-ivory/55" : "text-muted/80"
          }`}
        >
          Drop asset into /public/images/
        </p>
      </div>
    </div>
  );
}
