"use client";

import { useState, useTransition } from "react";
import { setItemAvailability, setItemPrice } from "@/app/admin/(dashboard)/menu/actions";

type Props = {
  id: string;
  name: string;
  priceRwf: number | null;
  isAvailable: boolean;
  hasVariants: boolean;
};

export function MenuAdminRow({ id, name, priceRwf, isAvailable, hasVariants }: Props) {
  const [available, setAvailable] = useState(isAvailable);
  const [price, setPrice] = useState(priceRwf === null ? "" : String(priceRwf));
  const [savedPrice, setSavedPrice] = useState(priceRwf === null ? "" : String(priceRwf));
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  function toggle() {
    const next = !available;
    setAvailable(next);
    startTransition(async () => {
      const res = await setItemAvailability(id, next);
      if (!res.ok) {
        setAvailable(!next);
        setMsg(res.error);
      }
    });
  }

  function savePrice() {
    if (price === savedPrice) return;
    const parsed = price.trim() === "" ? null : Number(price.replace(/[^0-9]/g, ""));
    startTransition(async () => {
      const res = await setItemPrice(id, parsed);
      if (res.ok) {
        setSavedPrice(price);
        setMsg("Saved");
        setTimeout(() => setMsg(null), 1500);
      } else {
        setMsg(res.error);
      }
    });
  }

  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-semibold ${available ? "text-cream" : "text-smoke line-through"}`}>
          {name}
        </p>
        {msg && <p className="text-xs text-gold-lt">{msg}</p>}
      </div>

      {hasVariants ? (
        <span className="text-xs italic text-smoke">variant pricing</span>
      ) : (
        <div className="flex items-center gap-1">
          <input
            type="text"
            inputMode="numeric"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            onBlur={savePrice}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            placeholder="ask"
            aria-label={`Price for ${name} in RWF`}
            className="w-24 rounded-lg border border-line bg-night px-2.5 py-1.5 text-right text-sm text-gold-lt focus:border-gold"
          />
          <span className="text-xs text-smoke">RWF</span>
        </div>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={available}
        aria-label={`${name} availability`}
        onClick={toggle}
        disabled={pending}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          available ? "bg-gold" : "bg-line"
        } disabled:opacity-50`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-night transition-transform ${
            available ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
