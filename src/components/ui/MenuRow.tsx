import type { MenuItem } from "@/lib/menu";
import { formatRwf } from "@/lib/menu";
import { Tag } from "./Tag";

/**
 * One menu line: name … price, with optional description, tags, variant
 * prices (Tot / ¼ Btl / Bottle) and out-of-stock state. Unknown prices
 * (XXX in the printed menu) render as "ask".
 */
export function MenuRow({ item }: { item: MenuItem }) {
  const unavailable = !item.isAvailable;

  return (
    <div className={`py-1.5 ${unavailable ? "opacity-45" : ""}`}>
      <div className="flex items-baseline gap-3">
        <span className="text-[15px] font-semibold text-cream">
          {item.name}
          {item.tags.length > 0 && (
            <span className="ml-2 inline-flex gap-1 align-middle">
              {item.tags.map((t) => (
                <Tag key={t} tag={t} />
              ))}
            </span>
          )}
          {unavailable && (
            <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-wider text-ember">
              Out of stock
            </span>
          )}
        </span>
        <span className="dots" aria-hidden="true" />
        {item.variants ? (
          <span className="max-w-[55%] text-right font-display text-sm font-semibold text-gold-lt">
            {item.variants
              .map((v) =>
                v.priceRwf === null ? `${v.label} —` : `${v.label} ${formatRwf(v.priceRwf)}`,
              )
              .join(" · ")}
          </span>
        ) : item.priceRwf === null ? (
          <span
            className="whitespace-nowrap font-display text-sm font-semibold italic text-terra"
            title="Price to be confirmed — ask your waiter"
          >
            ask
          </span>
        ) : (
          <span className="whitespace-nowrap font-display text-sm font-semibold text-gold-lt">
            {formatRwf(item.priceRwf)}
          </span>
        )}
      </div>
      {item.description && (
        <p className="mt-0.5 max-w-[95%] text-xs leading-relaxed text-smoke">
          {item.description}
        </p>
      )}
    </div>
  );
}
