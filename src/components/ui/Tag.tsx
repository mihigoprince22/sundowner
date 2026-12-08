const styles: Record<string, string> = {
  signature: "bg-amber text-after-dark border border-amber",
  veg: "bg-sand text-espresso border border-border-strong",
  spicy: "bg-ember text-ivory border border-ember",
  catering: "bg-espresso text-ivory border border-espresso",
  both: "bg-sand/80 text-muted border border-border-warm",
  kimihurura: "bg-ivory text-espresso border border-amber/60",
  "bk-arena": "bg-ivory text-ember border border-ember/50",
};

const labels: Record<string, string> = {
  signature: "★ Signature",
  veg: "Veg",
  spicy: "Spicy",
  catering: "Outside Catering",
  both: "Both Venues",
  kimihurura: "Kimihurura",
  "bk-arena": "BK Arena",
};

export function Tag({ tag }: { tag: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] ${
        styles[tag] ?? "border border-border-warm bg-sand text-muted"
      }`}
    >
      {labels[tag] ?? tag}
    </span>
  );
}
