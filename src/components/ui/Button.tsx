import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant =
  | "amber"
  | "gold"
  | "ember"
  | "espresso"
  | "outline"
  | "outlineDark"
  | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors " +
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-amber focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

/**
 * Contrast-verified Sunlit-to-Golden-Hour CTA variants:
 * - amber / gold: #E69124 Sunset Amber Gold with #23140E/#4A1C0E deep espresso text (>5.3:1 WCAG AA), hover #C85A17 Terracotta Ember
 * - ember: #C85A17 Terracotta Ember with #FAF6F0 ivory text, hover #4A1C0E Deep Espresso
 * - espresso: #4A1C0E Deep Espresso with #FAF6F0 ivory text
 * - outline: Light-canvas espresso hairline button
 * - outlineDark: After-Dark (#23140E) cream hairline button
 */
const variants: Record<Variant, string> = {
  amber:
    "bg-amber text-after-dark hover:bg-ember hover:text-ivory shadow-xs",
  gold: "bg-amber text-after-dark hover:bg-ember hover:text-ivory shadow-xs",
  ember: "bg-ember text-ivory hover:bg-espresso shadow-xs",
  espresso: "bg-espresso text-ivory hover:bg-after-dark shadow-xs",
  outline:
    "border border-espresso/30 bg-ivory/70 text-espresso hover:border-amber hover:bg-sand",
  outlineDark:
    "border border-ivory/35 bg-transparent text-ivory hover:border-amber hover:text-amber",
  ghost: "text-espresso hover:text-ember hover:bg-sand/60",
};

// Content-driven min-block-size (no fixed height) for WCAG 1.4.12 Text Spacing compliance.
const sizes: Record<Size, string> = {
  sm: "min-h-9 px-4 py-1.5 text-xs uppercase tracking-[0.14em]",
  md: "min-h-11 px-5 py-2 text-xs uppercase tracking-[0.16em]",
  lg: "min-h-12 px-7 py-2.5 text-xs sm:text-sm uppercase tracking-[0.16em]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "amber",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (props.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsLink;
    const external = /^(https?:|tel:|mailto:)/.test(href);
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          {...(anchorRest as ComponentPropsWithoutRef<"a">)}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cls}
        {...(anchorRest as ComponentPropsWithoutRef<"a">)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
