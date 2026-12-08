"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SunMark } from "@/components/ui/SunMark";
import { useVenue } from "@/components/VenueContext";
import {
  getVenueById,
  venues,
  venueWhatsappLink,
  type VenueId,
} from "@/data/venues";
import { formatRwf } from "@/lib/menu";

export interface PreOrderCatalogItem {
  id: string;
  name: string;
  category: string;
  priceRwf: number;
  note?: string;
}

const FEATURED_PREORDER_ITEMS: ReadonlyArray<PreOrderCatalogItem> = [
  {
    id: "nyama-choma-leg",
    name: "Nyama Choma Leg",
    category: "Signature Grill",
    priceRwf: 15000,
    note: "Slow wood-roasted goat leg",
  },
  {
    id: "nyama-choma-ribs-half",
    name: "Nyama Choma Ribs (Half)",
    category: "Signature Grill",
    priceRwf: 11000,
    note: "Smoky open-flame goat ribs",
  },
  {
    id: "nyama-choma-arm",
    name: "Nyama Choma Arm",
    category: "Signature Grill",
    priceRwf: 8000,
    note: "Wood-roasted goat arm",
  },
  {
    id: "sharing-platter",
    name: "Sharing Platter",
    category: "Group Platters",
    priceRwf: 40000,
    note: "Fish fingers, wings, BBQ chicken & goat arm",
  },
  {
    id: "fried-goat-ribs",
    name: "Fried Goat Ribs",
    category: "Signature Grill",
    priceRwf: 25000,
    note: "Crisp flame-finished goat ribs",
  },
  {
    id: "grilled-whole-chicken",
    name: "Grilled Whole Chicken",
    category: "Signature Grill",
    priceRwf: 20000,
  },
  {
    id: "grilled-tilapia",
    name: "Grilled Whole Tilapia Fish",
    category: "Signature Grill",
    priceRwf: 20000,
  },
  {
    id: "full-goat",
    name: "Full Goat (Celebration)",
    category: "Group Platters",
    priceRwf: 80000,
    note: "Recommended 2+ hrs notice",
  },
  {
    id: "lunch-buffet",
    name: "Sundowner Lunch Buffet",
    category: "Daily Buffet",
    priceRwf: 9000,
    note: "Midday Rwandan & East African spread",
  },
  {
    id: "goat-brochette",
    name: "Goat Brochette / Zingalo",
    category: "Brochettes & Sides",
    priceRwf: 2500,
  },
  {
    id: "plantain-imizuzu",
    name: "Fried Plantains / Imizuzu",
    category: "Brochettes & Sides",
    priceRwf: 4000,
  },
  {
    id: "special-sukuma-wiki",
    name: "Special Sukuma Wiki",
    category: "Brochettes & Sides",
    priceRwf: 3000,
  },
  {
    id: "chips",
    name: "Chips",
    category: "Brochettes & Sides",
    priceRwf: 3000,
  },
  {
    id: "passion-juice",
    name: "Fresh Passion Fruit Juice",
    category: "Drinks",
    priceRwf: 5000,
  },
  {
    id: "sundowner-spiced",
    name: "Sundowner Spiced Cocktail",
    category: "Drinks",
    priceRwf: 12000,
    note: "House signature with passion & ginger",
  },
];

interface CartEntry {
  item: PreOrderCatalogItem;
  qty: number;
}

interface PreOrderContextValue {
  isOpen: boolean;
  totalCount: number;
  openPreOrder: (initialItem?: PreOrderCatalogItem) => void;
  addToPreOrder: (item: PreOrderCatalogItem, openModal?: boolean) => void;
  closePreOrder: () => void;
}

const PreOrderContext = createContext<PreOrderContextValue>({
  isOpen: false,
  totalCount: 0,
  openPreOrder: () => {},
  addToPreOrder: () => {},
  closePreOrder: () => {},
});

export function usePreOrder(): PreOrderContextValue {
  return useContext(PreOrderContext);
}

export function PreOrderProvider({ children }: { children: ReactNode }) {
  const { venueId, setVenueId } = useVenue();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [customItems, setCustomItems] = useState<PreOrderCatalogItem[]>([]);
  const [mode, setMode] = useState<"dine-in" | "pickup">("dine-in");
  const [eta, setEta] = useState("In 45 minutes");
  const [guestName, setGuestName] = useState("");
  const [notes, setNotes] = useState("");

  const catalog = useMemo(() => {
    const baseIds = new Set(FEATURED_PREORDER_ITEMS.map((i) => i.id));
    return [
      ...FEATURED_PREORDER_ITEMS,
      ...customItems.filter((c) => !baseIds.has(c.id)),
    ];
  }, [customItems]);

  const addToPreOrder = useCallback(
    (item: PreOrderCatalogItem, shouldOpen = false) => {
      setCustomItems((prev) =>
        prev.some((p) => p.id === item.id) ? prev : [...prev, item],
      );
      setCart((prev) => {
        const existing = prev[item.id];
        return {
          ...prev,
          [item.id]: {
            item,
            qty: (existing?.qty ?? 0) + 1,
          },
        };
      });
      if (shouldOpen) {
        const dlg = dialogRef.current;
        if (dlg && !dlg.open) {
          dlg.showModal();
          setIsOpen(true);
        }
      }
    },
    [],
  );

  const openPreOrder = useCallback(
    (initialItem?: PreOrderCatalogItem) => {
      if (initialItem) {
        addToPreOrder(initialItem, false);
      }
      const dlg = dialogRef.current;
      if (dlg && !dlg.open) {
        dlg.showModal();
        setIsOpen(true);
      }
    },
    [addToPreOrder],
  );

  const closePreOrder = useCallback(() => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
    setIsOpen(false);
  }, []);

  // Native <dialog> close sync + Safari light-dismiss fallback when `closedBy` is unsupported
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    function handleClose() {
      if (dlg) dlg.returnValue = "";
      setIsOpen(false);
    }

    dlg.addEventListener("close", handleClose);

    let cleanupFallback: (() => void) | undefined;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dlg.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dlg.close();
        }
      };
      dlg.addEventListener("pointerdown", onDown);
      dlg.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dlg.removeEventListener("pointerdown", onDown);
        dlg.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dlg.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, []);

  function updateQty(item: PreOrderCatalogItem, delta: number) {
    setCart((prev) => {
      const nextQty = (prev[item.id]?.qty ?? 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[item.id];
        return rest;
      }
      return {
        ...prev,
        [item.id]: { item, qty: nextQty },
      };
    });
  }

  const cartEntries = useMemo(() => Object.values(cart), [cart]);
  const totalCount = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.qty, 0),
    [cartEntries],
  );
  const subtotalRwf = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.item.priceRwf * e.qty, 0),
    [cartEntries],
  );

  const activeVenue = getVenueById(venueId);

  const whatsappOrderUrl = useMemo(() => {
    const lines: string[] = [
      `Hi Sundowner! I'd like to place a WhatsApp Pre-Order:`,
      `• Venue: ${activeVenue.pillLabel}`,
      `• Service: ${
        mode === "dine-in"
          ? "Dine-In (Please start grill for arrival)"
          : "Takeaway / Pickup"
      }`,
      `• Estimated Arrival / Pickup: ${eta}`,
    ];
    if (guestName.trim()) {
      lines.push(`• Name: ${guestName.trim()}`);
    }
    if (cartEntries.length > 0) {
      lines.push("", "Order Items:");
      for (const entry of cartEntries) {
        lines.push(
          `- ${entry.qty}x ${entry.item.name} (${formatRwf(
            entry.item.priceRwf * entry.qty,
          )} RWF)`,
        );
      }
      lines.push(`Estimated Subtotal: ${formatRwf(subtotalRwf)} RWF`);
    } else {
      lines.push("", "Items: (Please advise today's grill availability)");
    }
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }
    return venueWhatsappLink(lines.join("\n"), venueId);
  }, [activeVenue.pillLabel, cartEntries, eta, guestName, mode, notes, subtotalRwf, venueId]);

  const contextValue = useMemo<PreOrderContextValue>(
    () => ({
      isOpen,
      totalCount,
      openPreOrder,
      addToPreOrder,
      closePreOrder,
    }),
    [addToPreOrder, closePreOrder, isOpen, openPreOrder, totalCount],
  );

  return (
    <PreOrderContext.Provider value={contextValue}>
      {children}

      {/* Native <dialog> modal — no role="dialog" or aria-modal per platform semantics */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto max-h-[90dvh] w-[min(94vw,42rem)] overflow-y-auto rounded-3xl border border-border-warm bg-ivory p-0 text-espresso shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border-warm bg-ivory/95 px-6 py-5 backdrop-blur">
          <div className="flex items-center gap-3">
            <SunMark className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ember">
                Skip the Grill Wait · Direct to +250 787 395 868
              </p>
              <h1
                id={titleId}
                className="font-display text-xl font-bold tracking-[-0.02em] text-espresso sm:text-2xl"
              >
                WhatsApp Grill &amp; Kitchen Pre-Order
              </h1>
            </div>
          </div>

          <form method="dialog">
            <button
              type="submit"
              value="cancel"
              aria-label="Close pre-order window"
              className="flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-sand/70 text-espresso transition-colors hover:border-amber hover:bg-sand"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>

        <div className="space-y-6 px-6 py-6">
          {/* Venue + Service Mode */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                1. Choose Venue
              </span>
              <div className="flex flex-col gap-2">
                {venues.map((v) => {
                  const active = v.id === venueId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setVenueId(v.id as VenueId)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                        active
                          ? "border-amber bg-amber/15 text-espresso"
                          : "border-border-warm bg-sand/50 text-muted hover:border-amber/60 hover:text-espresso"
                      }`}
                    >
                      <span className="block font-bold text-espresso">
                        {v.name}
                      </span>
                      <span className="text-[0.7rem] text-muted">
                        {v.address.neighbourhood} · {v.address.line1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  2. Dining Mode
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "dine-in" as const, label: "Dine-In Arrival" },
                    { id: "pickup" as const, label: "Takeaway Pickup" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={mode === opt.id}
                      onClick={() => setMode(opt.id)}
                      className={`min-h-10 cursor-pointer rounded-xl border px-3 text-xs font-semibold transition-colors ${
                        mode === opt.id
                          ? "border-amber bg-amber text-after-dark"
                          : "border-border-warm bg-sand/50 text-espresso hover:border-amber/60"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="preorder-eta"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Estimated Arrival / Pickup
                </label>
                <select
                  id="preorder-eta"
                  value={eta}
                  onChange={(e) => setEta(e.target.value)}
                  className="min-h-10 w-full rounded-xl border border-border-strong bg-ivory px-3 text-sm font-medium text-espresso focus:border-amber"
                >
                  <option value="In 30 minutes">In 30 minutes</option>
                  <option value="In 45 minutes">
                    In 45 minutes (Ideal for Nyama Choma)
                  </option>
                  <option value="In 1 hour">In 1 hour</option>
                  <option value="Today at Lunch (12:30 PM)">
                    Today at Lunch (12:30 PM)
                  </option>
                  <option value="This Evening (7:00 PM)">
                    This Evening (7:00 PM)
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Quick-Select Signature Grill & Platters */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                3. Select Nyama Choma, Platters &amp; Sides
              </span>
              {totalCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCart({})}
                  className="cursor-pointer text-xs font-semibold text-ember hover:underline"
                >
                  Clear items
                </button>
              )}
            </div>

            <div className="mt-2.5 grid max-h-64 gap-2 overflow-y-auto rounded-2xl border border-border-warm bg-sand/45 p-3 sm:grid-cols-2">
              {catalog.map((item) => {
                const qty = cart[item.id]?.qty ?? 0;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                      qty > 0
                        ? "border-amber bg-ivory shadow-2xs"
                        : "border-border-warm bg-ivory/80"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-espresso">
                        {item.name}
                      </p>
                      <p className="text-xs font-medium text-ember">
                        {formatRwf(item.priceRwf)} RWF
                      </p>
                      {item.note && (
                        <p className="truncate text-[0.68rem] text-muted">
                          {item.note}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {qty > 0 ? (
                        <>
                          <button
                            type="button"
                            onClick={() => updateQty(item, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-sand text-sm font-bold text-espresso hover:border-amber"
                          >
                            −
                          </button>
                          <span className="w-5 text-center text-sm font-bold text-espresso">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item, 1)}
                            aria-label={`Add one more ${item.name}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-amber text-sm font-bold text-after-dark hover:bg-ember hover:text-ivory"
                          >
                            +
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateQty(item, 1)}
                          aria-label={`Add ${item.name} to pre-order`}
                          className="min-h-8 cursor-pointer rounded-full border border-border-strong bg-ivory px-3 text-xs font-semibold text-espresso transition-colors hover:border-amber hover:bg-amber hover:text-after-dark"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Guest Name & Special Grill Notes */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="preorder-name"
                className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
              >
                Your Name <span className="font-normal">(optional)</span>
              </label>
              <input
                id="preorder-name"
                type="text"
                autoComplete="name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Jean-Paul"
                className="min-h-10 w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-espresso placeholder:text-muted/60 focus:border-amber"
              />
            </div>
            <div>
              <label
                htmlFor="preorder-notes"
                className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-muted"
              >
                Grill / Table Notes{" "}
                <span className="font-normal">(optional)</span>
              </label>
              <input
                id="preorder-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Extra pilipili, patio table, party of 4…"
                className="min-h-10 w-full rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-espresso placeholder:text-muted/60 focus:border-amber"
              />
            </div>
          </div>
        </div>

        {/* Sticky Footer Action Bar */}
        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-border-warm bg-sand/95 px-6 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {totalCount === 0
                ? "No dishes selected yet"
                : `${totalCount} ${totalCount === 1 ? "portion" : "portions"} selected`}
            </p>
            <p className="font-display text-lg font-bold text-espresso">
              {totalCount > 0
                ? `${formatRwf(subtotalRwf)} RWF`
                : "Pay in person on arrival"}
            </p>
          </div>

          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => closePreOrder()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-after-dark shadow-sm transition-colors hover:bg-ember hover:text-ivory"
          >
            Send Pre-Order on WhatsApp →
          </a>
        </div>
      </dialog>
    </PreOrderContext.Provider>
  );
}
