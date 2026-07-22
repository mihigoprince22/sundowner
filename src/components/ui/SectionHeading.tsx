import type { ReactNode } from "react";

/**
 * Eyebrow + display heading + optional lede, in brand style.
 * `tone="cream"` for use on light (cream) surfaces.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  tone = "night",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "night" | "cream";
  className?: string;
}) {
  const onNight = tone === "night";
  return (
    <div className={className}>
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.28em] ${
            onNight ? "text-gold" : "text-ember"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl ${
          onNight ? "text-cream" : "text-night"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-5 max-w-[62ch] text-lg leading-relaxed ${
            onNight ? "text-cream-2/90" : "text-night/75"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
