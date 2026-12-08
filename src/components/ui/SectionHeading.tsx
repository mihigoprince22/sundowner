import type { ReactNode } from "react";

/**
 * Editorial Eyebrow + Libre Baskerville Display Heading + Plus Jakarta Sans Lede.
 * `tone="light"` (default) for Sunlit Ivory (#FAF6F0) and Patio Sand (#EFE6DA) surfaces;
 * `tone="dark"` (or legacy `"night"` when used on dark roast) for After-Dark (#23140E) bands.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "dark" | "cream" | "night";
  className?: string;
}) {
  const isDark = tone === "dark";
  return (
    <div className={className}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.16em] ${
            isDark ? "text-amber" : "text-ember"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] [text-wrap:balance] sm:text-4xl md:text-[2.75rem] ${
          isDark ? "text-ivory" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 max-w-[62ch] text-base leading-[1.55] [text-wrap:pretty] sm:text-lg ${
            isDark ? "text-ivory/80" : "text-muted"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
