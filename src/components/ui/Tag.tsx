const styles: Record<string, string> = {
  signature: "bg-gold text-night",
  veg: "bg-transparent border border-cream/30 text-cream-2",
  spicy: "bg-ember/90 text-cream",
};

const labels: Record<string, string> = {
  signature: "Signature",
  veg: "Veg",
  spicy: "Spicy",
};

export function Tag({ tag }: { tag: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
        styles[tag] ?? "border border-cream/30 text-cream-2"
      }`}
    >
      {labels[tag] ?? tag}
    </span>
  );
}
