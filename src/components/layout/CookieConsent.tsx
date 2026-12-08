"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { en } from "@/lib/i18n/en";

const STORAGE_KEY = "sundowner-consent";

export type ConsentValue = "accepted" | "declined";
type ConsentSnapshot = ConsentValue | "pending" | "ssr";

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener("sundowner-consent", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("sundowner-consent", callback);
    window.removeEventListener("storage", callback);
  };
}

function getClientSnapshot(): ConsentSnapshot {
  return getConsent() ?? "pending";
}

function getServerSnapshot(): ConsentSnapshot {
  return "ssr";
}

/**
 * Non-overlapping in-flow analytics consent strip rendered cleanly above the global Footer.
 * Guarantees 0% viewport collision with /menu rows, /contact cards, or the
 * "Request reservation" submit button on /reservations across all screen sizes.
 */
export function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getClientSnapshot,
    getServerSnapshot,
  );

  function decide(value: ConsentValue) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent("sundowner-consent", { detail: value }));
  }

  if (consent !== "pending") return null;

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      className="border-t border-border-warm bg-sand px-5 py-3.5 text-espresso"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs leading-[1.55] text-muted sm:text-sm">
          {en.cookies.message}{" "}
          <Link
            href="/privacy"
            className="font-semibold text-espresso underline underline-offset-2 hover:text-ember"
          >
            {en.cookies.learnMore}
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="min-h-9 cursor-pointer rounded-full bg-amber px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-after-dark transition-colors hover:bg-ember hover:text-ivory"
          >
            {en.cookies.accept}
          </button>
          <button
            type="button"
            onClick={() => decide("declined")}
            className="min-h-9 cursor-pointer rounded-full border border-espresso/30 bg-ivory px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-amber"
          >
            {en.cookies.decline}
          </button>
        </div>
      </div>
    </div>
  );
}
