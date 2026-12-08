/**
 * Official 6-block golden-amber (#E69124) sunburst mark & compact wordmark,
 * derived from the real Sundowner identity for compact icons & admin chrome.
 */
export function SunMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 310 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g fill="#E69124">
        <path d="M7.2 155.4L7.6 173.6L10 188.8L14 203.6L18.2 213.8L95.6 178.6L99.6 176.2L97.4 163L95.2 162L8.4 154.8Z" />
        <path d="M20.4 97L15.6 108.6L10 128.6L9.2 133L9.8 135.8L98.8 143L99.4 142.4L101 136.6L103.8 130.4L103 128.8L31 80L30 79.8Z" />
        <path d="M87.8 25.6L71.4 35.6L58.8 45.6L46.8 57.2L42 63L42 64L115.6 113.6L125.6 105.4L126.6 103.8L88.6 25.6Z" />
        <path d="M166.6 6.8L150.6 6.8L137.4 8.4L114.2 14L106.8 17.2L145 96.2L159.8 93.2L166.6 14.8Z" />
        <path d="M187.2 8.4L186 13.8L179.6 95L193.4 100L244.2 28.6L230.8 21.2L217.2 15.6L198 10Z" />
        <path d="M262 40.4L260.6 40L210 110.2L210.4 112.2L219.2 122.2L292.4 89L300.2 84.8L293 73L281.8 58.8L270.2 47.2Z" />
      </g>
    </svg>
  );
}

/** Lowercase flared serif wordmark matching the official Sundowner lockup. */
export function Wordmark({
  className = "text-2xl",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`font-display font-bold tracking-[-0.02em] ${
        tone === "dark" ? "text-ivory" : "text-espresso"
      } ${className}`}
    >
      sundowner
    </span>
  );
}
