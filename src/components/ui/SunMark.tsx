/**
 * The Sundowner mark — a setting sun that doubles as a glowing coal.
 * Rays above, horizon lines below. From the brand identity guidelines.
 */
export function SunMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sunmark-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4C46A" />
          <stop offset="0.55" stopColor="#EBA43B" />
          <stop offset="1" stopColor="#C1440E" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="58" r="30" fill="url(#sunmark-g)" />
      <g stroke="#EBA43B" strokeWidth="4" strokeLinecap="round">
        <line x1="60" y1="8" x2="60" y2="20" />
        <line x1="24" y1="22" x2="31" y2="31" />
        <line x1="96" y1="22" x2="89" y2="31" />
        <line x1="10" y1="58" x2="22" y2="58" />
        <line x1="98" y1="58" x2="110" y2="58" />
      </g>
      <g stroke="#F5ECDD" strokeWidth="5" strokeLinecap="round">
        <line x1="18" y1="96" x2="102" y2="96" />
        <line x1="30" y1="108" x2="90" y2="108" />
      </g>
    </svg>
  );
}

/** Text lockup: Sun<em>downer</em> in Fraunces. */
export function Wordmark({ className = "text-3xl" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold tracking-tight ${className}`}>
      Sun
      <em className="italic text-gold-lt">downer</em>
    </span>
  );
}
