"use client";

import { usePreOrder } from "@/components/PreOrderModal";
import type { MenuItem } from "@/lib/menu";
import { formatRwf } from "@/lib/menu";
import { Tag } from "./Tag";

/**
 * One menu line on a Warm Sunlit Ivory canvas.
 * Shows dish name, dietary/signature tags, subtle venue availability badge,
 * optional description (line-height 1.55), RWF price, and quick WhatsApp Pre-Order trigger.
 */
export function MenuRow({
  item,
  categoryName = "Menu",
}: {
  item: MenuItem;
  categoryName?: string;
}) {
  const { addToPreOrder } = usePreOrder();
  const unavailable = !item.isAvailable;
  const canPreOrder = !unavailable && item.priceRwf !== null && !item.variants;

  return (
    <div
      className={`group flex items-start justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-sand/55 ${
        unavailable ? "opacity-45" : ""
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[0.95rem] font-semibold leading-snug text-espresso">
            {item.name}
          </span>
          {item.tags.map((t) => (
            <Tag key={t} tag={t} />
          ))}
          {item.venue && <Tag tag={item.venue} />}
          {unavailable && (
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ember">
              Out of stock
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1 max-w-[64ch] text-xs leading-[1.55] text-muted sm:text-[0.8125rem]">
            {item.description}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {item.variants ? (
          <div className="flex flex-col items-end gap-0.5">
            {item.variants.map((v) => (
              <span
                key={v.label}
                className="whitespace-nowrap text-xs leading-[1.55] text-espresso"
              >
                <span className="text-muted">{v.label}</span>{" "}
                <span className="font-semibold text-espresso">
                  {v.priceRwf === null ? "—" : formatRwf(v.priceRwf)}
                </span>
              </span>
            ))}
          </div>
        ) : item.priceRwf === null ? (
          <span
            className="whitespace-nowrap font-display text-sm font-bold italic text-ember"
            title="Price to be confirmed — ask your waiter"
          >
            ask
          </span>
        ) : (
          <span className="whitespace-nowrap text-[0.95rem] font-bold leading-[1.55] text-espresso">
            {formatRwf(item.priceRwf)}{" "}
            <span className="text-[0.7rem] font-semibold text-muted">RWF</span>
          </span>
        )}

        {canPreOrder && item.priceRwf !== null && (
          <button
            type="button"
            onClick={() =>
              addToPreOrder(
                {
                  id: item.id,
                  name: item.name,
                  category: categoryName,
                  priceRwf: item.priceRwf!,
                },
                true,
              )
            }
            aria-label={`Pre-order ${item.name} on WhatsApp`}
            className="hidden min-h-8 cursor-pointer items-center rounded-full border border-border-strong bg-ivory px-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-espresso opacity-85 transition-all hover:border-amber hover:bg-amber hover:text-after-dark sm:inline-flex"
          >
            + Pre-Order
          </button>
        )}
      </div>
    </div>
  );
}
