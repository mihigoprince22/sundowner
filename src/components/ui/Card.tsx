import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-line bg-char p-7 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display text-xl font-semibold text-cream">{children}</h3>
  );
}

export function CardBody({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-[15px] leading-relaxed text-smoke">{children}</p>;
}
