"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_VENUE_ID,
  getVenueById,
  venues,
  type VenueConfig,
  type VenueId,
} from "@/data/venues";

const STORAGE_KEY = "sundowner-active-venue";
const EVENT_NAME = "sundowner-venue-change";

function readClientVenue(): VenueId {
  if (typeof window === "undefined") return DEFAULT_VENUE_ID;
  try {
    const params = new URLSearchParams(window.location.search);
    const urlVenue = params.get("venue");
    if (urlVenue === "kimihurura" || urlVenue === "bk-arena") {
      return urlVenue;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "kimihurura" || saved === "bk-arena") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_VENUE_ID;
}

function subscribeVenue(callback: () => void): () => void {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

interface VenueContextValue {
  venueId: VenueId;
  venue: VenueConfig;
  setVenueId: (id: VenueId) => void;
}

const VenueContext = createContext<VenueContextValue>({
  venueId: DEFAULT_VENUE_ID,
  venue: getVenueById(DEFAULT_VENUE_ID),
  setVenueId: () => {},
});

export function VenueProvider({ children }: { children: ReactNode }) {
  const venueId = useSyncExternalStore(
    subscribeVenue,
    readClientVenue,
    () => DEFAULT_VENUE_ID,
  );

  const setVenueId = useCallback((id: VenueId) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
      const url = new URL(window.location.href);
      if (url.searchParams.has("venue")) {
        url.searchParams.set("venue", id);
        window.history.replaceState(null, "", url.toString());
      }
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: id }));
  }, []);

  const value = useMemo<VenueContextValue>(
    () => ({
      venueId,
      venue: getVenueById(venueId),
      setVenueId,
    }),
    [setVenueId, venueId],
  );

  return <VenueContext.Provider value={value}>{children}</VenueContext.Provider>;
}

export function useVenue(): VenueContextValue {
  return useContext(VenueContext);
}

/**
 * Interactive Global Venue Switcher Pill
 * Synchronizes active venue across Hero, Header, Menu, Events, Reservations, and Contact.
 */
export function VenueSwitcher({
  size = "md",
  tone = "light",
  className = "",
}: {
  size?: "sm" | "md";
  tone?: "light" | "dark";
  className?: string;
}) {
  const { venueId, setVenueId } = useVenue();

  const containerCls =
    tone === "dark"
      ? "border-ivory/20 bg-ivory/10 text-ivory"
      : "border-border-warm bg-sand/90 text-espresso";

  return (
    <div
      role="group"
      aria-label="Select Sundowner venue"
      className={`inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border p-1.5 sm:rounded-full sm:p-1 ${containerCls} ${className}`}
    >
      {venues.map((v) => {
        const active = v.id === venueId;
        return (
          <button
            key={v.id}
            type="button"
            aria-pressed={active}
            onClick={() => setVenueId(v.id)}
            className={`cursor-pointer rounded-full font-semibold uppercase tracking-[0.14em] transition-all ${
              size === "sm"
                ? "min-h-8 px-3 py-1 text-[0.65rem]"
                : "min-h-10 px-4 py-1.5 text-[0.7rem] sm:px-5 sm:text-xs"
            } ${
              active
                ? "bg-amber text-after-dark shadow-xs"
                : tone === "dark"
                  ? "text-ivory/80 hover:text-ivory"
                  : "text-muted hover:text-espresso"
            }`}
          >
            {size === "sm" ? v.shortName : v.pillLabel}
          </button>
        );
      })}
    </div>
  );
}
