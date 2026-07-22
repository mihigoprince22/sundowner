import type { MenuItem } from "@/lib/menu";
import { formatRwf } from "@/lib/menu";
import { Tag } from "./Tag";

/**
 * One menu line. Name + tags on the left with an optional description below;
 * price aligned on the right. Spirits with variant pricing (Tot / ¼ Btl /
 * Bottle) show labelled price chips. Unknown prices (XXX in the printed menu)
 * render as "ask"; out-of-stock items are dimmed with a badge.
 */
export function MenuRow({ item }: { item: MenuItem }) {
  const unavailable = !item.isAvailable;

  return (
    <div
      className={`group flex items-start justify-between gap-4 rounded-lg px-2 py-2.5 transition-colors hover:bg-cream/[0.03] ${
        unavailable ? "opacity-45" : ""
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[15px] font-semibold leading-tight text-cream">
            {item.name}
          </span>
          {item.tags.map((t) => (
            <Tag key={t} tag={t} />
          ))}
          {unavailable && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-ember">
              Out of stock
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1 text-xs leading-relaxed text-smoke">
            {item.description}
          </p>
        )}
      </div>

      {item.variants ? (
        <div className="flex shrink-0 flex-col items-end gap-0.5">
          {item.variants.map((v) => (
            <span key={v.label} className="whitespace-nowrap text-xs text-cream-2">
              <span className="text-smoke">{v.label}</span>{" "}
              <span className="font-display font-semibold text-gold-lt">
                {v.priceRwf === null ? "—" : formatRwf(v.priceRwf)}
              </span>
            </span>
          ))}
        </div>
      ) : item.priceRwf === null ? (
        <span
          className="shrink-0 whitespace-nowrap font-display text-sm font-semibold italic text-terra"
          title="Price to be confirmed — ask your waiter"
        >
          ask
        </span>
      ) : (
        <span className="shrink-0 whitespace-nowrap font-display text-[15px] font-semibold text-gold-lt">
          {formatRwf(item.priceRwf)}
        </span>
      )}
    </div>
  );
}
