import type { ReactNode } from "react";

type CardSurface = "ivory" | "sand" | "dark";

const surfaceClasses: Record<CardSurface, string> = {
  ivory: "border-border-warm bg-ivory text-espresso",
  sand: "border-border-warm bg-sand text-espresso",
  dark: "border-ivory/15 bg-[#2D1A12] text-ivory",
};

export function Card({
  children,
  surface = "ivory",
  className = "",
}: {
  children: ReactNode;
  surface?: CardSurface;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border p-6 sm:p-7 shadow-[0_1px_2px_rgba(74,28,14,0.04)] ${surfaceClasses[surface]} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <h3
      className={`font-display text-xl font-bold tracking-[-0.02em] ${
        tone === "dark" ? "text-ivory" : "text-espresso"
      } ${className}`}
    >
      {children}
    </h3>
  );
}

export function CardBody({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={`mt-2 text-[0.9375rem] leading-[1.55] ${
        tone === "dark" ? "text-ivory/80" : "text-muted"
      } ${className}`}
    >
      {children}
    </p>
  );
}
