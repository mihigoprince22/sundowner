"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";

export type SundownerLogoVariant = "restaurant" | "sports-cafe";
export type SundownerLogoTheme = "light" | "dark";

export interface SundownerKineticLogoProps {
  variant: SundownerLogoVariant;
  theme?: SundownerLogoTheme;
  animateOnMount?: boolean;
  replayOnHover?: boolean;
  className?: string;
}

/**
 * Exact 6 golden-amber (#E69124) trapezoid sun blocks traced at sub-pixel accuracy
 * from the 2720x1530 official Sundowner master mark, ordered clockwise (bottom-left -> top-right).
 */
const SUN_BLOCKS: ReadonlyArray<{ cx: number; cy: number; d: string }> = [
  {
    cx: 45.37,
    cy: 178.75,
    d: "M7.20 155.40L7.60 173.60L10.00 188.80L14.00 203.60L18.20 213.80L95.60 178.60L99.60 176.20L97.40 163.00L95.20 162.00L8.40 154.80Z",
  },
  {
    cx: 50.85,
    cy: 118.55,
    d: "M20.40 97.00L15.60 108.60L10.00 128.60L9.20 133.00L9.80 135.80L98.80 143.00L99.40 142.40L101.00 136.60L103.80 130.40L103.00 128.80L31.00 80.00L30.00 79.80Z",
  },
  {
    cx: 86.53,
    cy: 69.19,
    d: "M87.80 25.60L71.40 35.60L58.80 45.60L46.80 57.20L42.00 63.00L42.00 64.00L115.60 113.60L125.60 105.40L126.60 103.80L88.60 25.60Z",
  },
  {
    cx: 142.66,
    cy: 43.68,
    d: "M166.60 6.80L150.60 6.80L137.40 8.40L114.20 14.00L106.80 17.20L145.00 96.20L159.80 93.20L166.60 14.80Z",
  },
  {
    cx: 204.43,
    cy: 48.72,
    d: "M187.20 8.40L186.00 13.80L179.60 95.00L193.40 100.00L244.20 28.60L230.80 21.20L217.20 15.60L198.00 10.00Z",
  },
  {
    cx: 255.2,
    cy: 83.23,
    d: "M262.00 40.40L260.60 40.00L210.00 110.20L210.40 112.20L219.20 122.20L292.40 89.00L300.20 84.80L293.00 73.00L281.80 58.80L270.20 47.20Z",
  },
];

/** Anchor lowercase flared serif 's' */
const ANCHOR_S_PATH =
  "M146.20 135.20L140.60 136.00L133.00 138.40L127.20 141.60L122.00 146.40L119.20 150.60L117.60 155.00L117.20 164.80L120.00 172.40L122.40 175.80L126.40 179.40L135.40 184.60L154.40 192.60L161.60 198.00L164.40 202.20L165.60 206.20L165.60 211.20L164.80 214.00L160.60 219.60L154.00 222.80L147.40 223.20L141.80 221.60L137.00 217.80L134.20 212.00L133.80 206.60L135.40 199.80L134.40 199.20L127.40 202.00L112.20 209.60L111.80 210.40L117.60 220.60L121.60 224.60L126.20 227.80L131.00 230.20L139.40 232.60L154.00 233.00L165.20 230.20L171.80 226.60L177.40 221.40L180.60 216.40L183.00 210.40L184.20 204.00L184.20 196.20L183.00 189.80L179.80 182.60L173.40 175.20L162.80 168.80L142.20 160.40L137.40 156.60L136.20 154.00L136.60 149.40L139.80 145.80L145.80 143.80L151.20 144.20L156.80 146.60L161.60 150.80L164.80 156.20L166.00 161.20L168.20 161.60L179.00 145.00L168.80 139.20L162.00 136.80L156.00 135.60Z";

/** Remaining 8 wordmark glyphs ('u','n','d','o','w','n','e','r') with exact xMax caret stops */
const TYPEWRITER_GLYPHS: ReadonlyArray<{
  char: string;
  xMax: number;
  d: string;
}> = [
  {
    char: "u",
    xMax: 277.4,
    d: "M200.60 135.20L195.20 144.20L191.20 154.60L189.20 162.60L187.60 175.80L187.60 189.20L188.80 199.20L192.40 210.40L196.80 217.80L202.00 223.40L209.00 228.20L213.40 230.20L222.20 232.60L277.20 233.00L277.40 231.00L274.60 228.20L271.80 223.60L269.40 213.60L269.40 154.20L271.80 145.00L275.00 140.00L277.40 137.60L277.40 135.40L236.00 135.40L236.00 137.60L239.20 140.80L242.40 146.60L244.00 153.00L244.00 216.40L241.40 219.20L236.80 222.00L232.40 223.20L228.60 223.20L222.80 220.80L218.60 216.00L214.60 205.20L213.00 193.20L213.00 174.60L214.60 163.00L218.60 149.80L226.20 135.40Z",
  },
  {
    char: "n-1",
    xMax: 372.8,
    d: "M357.00 141.20L353.20 138.40L347.60 136.00L342.40 135.20L336.20 136.00L329.80 138.40L323.60 142.40L314.40 151.20L312.60 143.80L308.40 135.60L280.80 135.80L280.80 137.20L284.40 141.20L286.80 145.40L288.80 152.60L288.80 216.00L287.20 222.40L284.40 227.40L280.80 231.00L281.00 233.00L322.20 232.80L322.20 231.00L319.40 228.20L315.80 222.00L314.20 215.60L314.20 166.60L321.00 156.40L325.40 153.00L329.40 151.40L334.00 151.40L336.20 152.60L338.40 155.40L339.60 161.00L339.60 214.40L337.60 223.20L334.80 227.80L331.60 231.00L331.60 232.80L372.80 232.80L372.60 231.00L367.00 223.60L365.00 217.20L364.60 156.60L363.00 150.60L360.60 145.80Z",
  },
  {
    char: "d",
    xMax: 451.8,
    d: "M419.40 86.80L419.20 133.20L417.60 134.00L407.40 135.60L396.20 140.40L386.40 147.60L382.00 152.80L376.80 162.20L373.60 173.40L372.80 185.20L374.40 197.20L378.80 208.40L384.40 216.60L392.00 223.40L400.20 228.20L411.40 231.80L420.20 233.00L451.60 233.00L451.80 231.00L448.20 227.00L445.80 222.40L443.80 214.00L443.80 119.00L445.80 111.00L451.40 100.20ZM417.80 144.20L419.20 144.60L418.80 222.80L412.80 220.00L408.20 215.40L405.00 210.40L400.20 198.80L398.20 186.80L398.60 175.80L402.20 161.80L406.60 153.40L409.80 149.20L413.40 146.20Z",
  },
  {
    char: "o",
    xMax: 547.0,
    d: "M492.60 135.60L483.40 138.00L474.60 142.40L467.60 147.60L461.60 154.40L455.60 165.00L452.80 174.20L452.00 179.40L452.40 192.00L455.20 202.40L459.20 210.40L464.00 217.00L472.40 224.60L479.00 228.60L489.40 232.20L494.20 233.00L508.00 232.60L516.40 230.20L523.60 226.60L532.60 219.80L537.40 214.20L542.60 205.60L546.20 194.80L547.00 190.00L546.60 175.40L543.80 165.40L540.60 159.00L535.40 151.60L527.00 144.00L519.60 139.60L508.80 136.00L502.80 135.20ZM485.80 147.40L489.40 146.60L494.80 147.00L500.80 149.40L507.40 154.20L516.00 165.40L521.60 177.40L524.80 190.60L524.80 204.80L523.20 210.40L520.40 215.80L517.40 218.80L511.60 221.60L505.00 221.60L500.20 220.00L494.40 216.40L489.00 211.40L485.00 206.20L478.20 193.60L475.80 186.40L474.20 178.40L474.20 164.20L476.60 156.20L479.00 152.40L481.60 149.80Z",
  },
  {
    char: "w",
    xMax: 679.0,
    d: "M539.20 135.40L582.40 232.60L610.60 181.60L633.60 232.40L634.20 232.40L679.00 135.60L653.00 135.20L652.40 135.80L652.40 137.20L656.40 141.60L658.80 146.20L659.60 150.20L659.20 154.00L644.00 187.60L642.80 188.60L627.40 155.60L625.80 150.00L626.60 145.40L628.60 141.60L632.20 137.60L632.20 135.40L590.60 135.20L590.40 136.00L605.60 169.40L593.00 192.20L588.20 182.80L575.00 152.40L574.60 148.60L575.40 145.40L578.60 140.00L581.00 137.60L581.00 135.40Z",
  },
  {
    char: "n-2",
    xMax: 769.0,
    d: "M753.00 140.40L749.60 138.00L743.60 135.60L738.60 135.20L733.80 136.00L724.40 140.40L718.40 145.20L713.00 151.40L711.00 143.40L706.80 135.60L680.40 135.80L680.40 137.80L683.20 140.80L686.00 145.80L688.00 154.20L688.00 214.40L686.40 222.00L683.20 227.80L680.00 231.40L680.20 233.00L720.60 232.80L720.60 231.00L717.80 228.20L714.60 222.80L712.60 214.80L712.60 166.60L717.00 159.20L721.60 154.20L725.80 151.80L729.00 151.20L731.60 151.40L734.40 153.40L736.00 156.20L736.80 160.20L736.80 214.40L735.20 222.00L732.00 227.80L728.80 231.00L728.80 232.80L769.00 232.80L769.00 231.00L766.20 227.80L763.00 222.00L761.40 214.40L761.40 156.60L758.20 147.00Z",
  },
  {
    char: "e",
    xMax: 855.0,
    d: "M810.20 135.20L801.00 136.80L792.60 140.40L785.60 145.20L779.20 152.00L775.20 158.20L771.20 167.80L769.20 178.20L769.20 189.20L770.80 198.40L773.60 206.40L778.40 215.00L786.00 223.40L793.80 228.60L801.80 231.80L807.80 233.00L817.60 233.00L828.00 230.20L834.80 226.60L841.20 221.40L844.60 217.80L849.40 210.80L852.20 205.20L855.00 197.00L848.60 194.40L844.00 202.20L838.60 207.60L831.20 212.00L822.80 214.00L818.20 214.00L811.40 212.40L804.40 208.40L798.20 201.80L794.20 195.20L791.80 189.20L792.20 187.80L850.40 160.60L847.80 155.00L843.40 148.80L834.80 141.60L829.60 138.80L822.80 136.40L815.20 135.20ZM821.20 152.80L826.00 160.60L825.60 162.40L790.00 179.00L789.40 178.60L789.40 162.60L791.00 157.00L795.60 149.80L799.00 147.40L802.20 146.20L808.40 145.80L814.80 147.80Z",
  },
  {
    char: "r",
    xMax: 926.0,
    d: "M853.80 135.60L853.60 137.60L858.40 143.80L861.20 152.20L861.20 216.40L859.60 222.40L856.80 227.40L853.60 231.00L853.60 232.80L894.00 233.00L894.20 231.40L888.20 223.20L886.20 215.60L886.20 165.80L889.40 159.80L893.40 155.00L897.40 152.20L901.60 151.80L905.20 155.00L907.60 161.00L908.00 164.80L909.20 166.20L924.60 146.60L919.80 140.40L914.00 136.80L910.00 135.60L902.60 135.60L896.20 137.60L891.60 140.40L885.60 146.00L880.40 135.60Z",
  },
];

const CARET_X_KEYFRAMES = [
  186,
  ...TYPEWRITER_GLYPHS.map((g) => g.xMax + 2),
  928,
];

/**
 * Isolated Hyper-Motion Sundowner Logo ("Sunburst-to-Typewriter")
 * - CLS = 0: Fixed 940x245 viewBox + intrinsic aspect-[940/245] width reservation.
 * - Scoped SVG only: Zero global CSS overrides, zero body scroll locks.
 * - Accessible: Immediate static render when prefers-reduced-motion is enabled.
 */
export function SundownerKineticLogo({
  variant,
  theme = "light",
  animateOnMount = true,
  replayOnHover = false,
  className = "h-10 md:h-12",
}: SundownerKineticLogoProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawId = useId().replace(/:/g, "");
  const horizonClipId = `sd-horizon-${rawId}`;
  const glowGradId = `sd-glow-${rawId}`;

  const wordmarkFill = theme === "dark" ? "#FAF6F0" : "#4A1C0E";
  const sunFill = "#E69124";
  const subLabel = variant === "sports-cafe" ? "SPORTS CAFE" : "RESTAURANT";
  const accessibleTitle =
    variant === "sports-cafe" ? "Sundowner Sports Cafe" : "Sundowner Restaurant";

  // Track live variant switches (and optional hover ripples) via render-time prop diffing (zero cascading effect renders).
  const [trackedVariant, setTrackedVariant] = useState<SundownerLogoVariant>(variant);
  const [rippleKey, setRippleKey] = useState(0);
  const [rippleDirection, setRippleDirection] = useState<"ccw" | "cw">("ccw");
  const [hasSwitched, setHasSwitched] = useState(false);

  if (trackedVariant !== variant) {
    setTrackedVariant(variant);
    setHasSwitched(true);
    if (!prefersReducedMotion) {
      setRippleDirection("ccw");
      setRippleKey((k) => k + 1);
    }
  }

  const shouldAnimateEntrance = Boolean(animateOnMount && !prefersReducedMotion);

  function handleMouseEnter() {
    if (replayOnHover && !prefersReducedMotion) {
      setRippleDirection("cw");
      setRippleKey((k) => k + 1);
    }
  }

  // Static reduced-motion (or static navbar when idle without active ripple)
  if (prefersReducedMotion) {
    return (
      <svg
        viewBox="0 0 940 245"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={accessibleTitle}
        className={`aspect-[940/245] w-auto shrink-0 select-none overflow-visible ${className}`}
      >
        <title>{accessibleTitle}</title>
        <g data-layer="sun-blocks" fill={sunFill}>
          {SUN_BLOCKS.map((block, idx) => (
            <path key={idx} d={block.d} />
          ))}
        </g>
        <g data-layer="wordmark" fill={wordmarkFill} fillRule="evenodd" clipRule="evenodd">
          <path d={ANCHOR_S_PATH} />
          {TYPEWRITER_GLYPHS.map((g) => (
            <path key={g.char} d={g.d} />
          ))}
        </g>
        <g data-layer="sub-brand">
          <text
            x="467"
            y="116"
            fill={wordmarkFill}
            fontSize="40"
            fontWeight="600"
            style={{
              fontFamily: "var(--font-sans), 'Plus Jakarta Sans', system-ui, sans-serif",
              letterSpacing: "0.16em",
            }}
          >
            {subLabel}
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 940 245"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={accessibleTitle}
      onMouseEnter={handleMouseEnter}
      className={`aspect-[940/245] w-auto shrink-0 select-none overflow-visible ${className}`}
    >
      <title>{accessibleTitle}</title>
      <defs>
        {/* Horizon arc mask keeping rising sun blocks crisp above the lower-left horizon */}
        <clipPath id={horizonClipId}>
          <path d="M -20 -30 H 340 V 145 L 108 188 L 12 232 H -20 Z" />
        </clipPath>
        <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E69124" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#E69124" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1 — 6 Golden-Amber Sun Blocks (#E69124) Rising into the "s" (0.00s – 0.65s) */}
      <g data-layer="sun-blocks" clipPath={`url(#${horizonClipId})`}>
        {shouldAnimateEntrance && (
          <motion.circle
            cx="152"
            cy="142"
            r="68"
            fill={`url(#${glowGradId})`}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.18, 1.3] }}
            transition={{ duration: 0.42, delay: 0.42, ease: "easeOut" }}
          />
        )}

        {SUN_BLOCKS.map((block, idx) => {
          const isRippling = rippleKey > 0;
          const rippleOrder = rippleDirection === "ccw" ? 5 - idx : idx;

          return (
            <motion.g
              key={`${idx}-${rippleKey}`}
              style={{
                transformOrigin: `${block.cx}px ${block.cy}px`,
                transformBox: "view-box",
              }}
              initial={
                isRippling
                  ? { opacity: 1, x: 0, y: 0, scale: 1 }
                  : shouldAnimateEntrance
                    ? { opacity: 0, x: -10, y: 18, scale: 0.65 }
                    : { opacity: 1, x: 0, y: 0, scale: 1 }
              }
              animate={
                isRippling
                  ? {
                      opacity: [1, 0.72, 1],
                      scale: [1, 1.08, 1],
                      x: 0,
                      y: 0,
                    }
                  : {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                    }
              }
              transition={
                isRippling
                  ? {
                      duration: 0.22,
                      delay: rippleOrder * 0.026,
                      ease: "easeInOut",
                    }
                  : shouldAnimateEntrance
                    ? {
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: idx * 0.06,
                      }
                    : { duration: 0 }
              }
            >
              <path d={block.d} fill={sunFill} />
            </motion.g>
          );
        })}
      </g>

      {/* LAYER 2 — Anchor "s" + Hyper-Motion Typewriter Reveal (0.65s – 1.25s) */}
      <g data-layer="wordmark" fill={wordmarkFill} fillRule="evenodd" clipRule="evenodd">
        <motion.path
          d={ANCHOR_S_PATH}
          style={{
            transformOrigin: "148px 184px",
            transformBox: "view-box",
          }}
          initial={
            shouldAnimateEntrance ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }
          }
          animate={
            shouldAnimateEntrance
              ? { opacity: [0, 1, 1], scale: [0.94, 1.04, 1] }
              : { opacity: 1, scale: 1 }
          }
          transition={
            shouldAnimateEntrance
              ? { duration: 0.24, delay: 0.52, times: [0, 0.55, 1], ease: "easeOut" }
              : { duration: 0 }
          }
        />

        {TYPEWRITER_GLYPHS.map((glyph, idx) => (
          <motion.path
            key={glyph.char}
            d={glyph.d}
            initial={
              shouldAnimateEntrance ? { opacity: 0, x: -3 } : { opacity: 1, x: 0 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={
              shouldAnimateEntrance
                ? {
                    duration: 0.075,
                    delay: 0.65 + idx * 0.055,
                    ease: "easeOut",
                  }
                : { duration: 0 }
            }
          />
        ))}

        {/* 2px Vertical Sunset Amber (#E69124) Typewriter Caret */}
        {shouldAnimateEntrance && (
          <motion.rect
            y="92"
            width="3"
            height="142"
            rx="1.5"
            fill={sunFill}
            initial={{ x: 186, opacity: 0 }}
            animate={{
              x: CARET_X_KEYFRAMES,
              opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            }}
            transition={{
              x: {
                duration: 0.5,
                delay: 0.64,
                ease: "linear",
              },
              opacity: {
                duration: 0.62,
                delay: 0.62,
                times: [0, 0.05, 0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.84, 1],
                ease: "easeOut",
              },
            }}
          />
        )}
      </g>

      {/* LAYER 3 — Sub-Brand Lockup & Live Venue Switch Morph (1.25s – 1.60s) */}
      <g data-layer="sub-brand">
        <AnimatePresence mode="wait" initial={shouldAnimateEntrance}>
          <motion.text
            key={variant}
            x="467"
            y="116"
            fill={wordmarkFill}
            fontSize="40"
            fontWeight="600"
            initial={
              !hasSwitched && shouldAnimateEntrance
                ? { opacity: 0, y: 6, letterSpacing: "0.05em" }
                : hasSwitched
                  ? { opacity: 0, y: 5, letterSpacing: "0.14em" }
                  : { opacity: 1, y: 0, letterSpacing: "0.16em" }
            }
            animate={{ opacity: 1, y: 0, letterSpacing: "0.16em" }}
            exit={{ opacity: 0, y: -5 }}
            transition={
              !hasSwitched && shouldAnimateEntrance
                ? { duration: 0.35, delay: 1.25, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.16, ease: "easeOut" }
            }
            style={{
              fontFamily: "var(--font-sans), 'Plus Jakarta Sans', system-ui, sans-serif",
            }}
          >
            {subLabel}
          </motion.text>
        </AnimatePresence>
      </g>
    </svg>
  );
}
