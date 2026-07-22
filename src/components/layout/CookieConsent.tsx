"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { en } from "@/lib/i18n/en";

const STORAGE_KEY = "sundowner-consent";

export type ConsentValue = "accepted" | "declined";

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(STORAGE_KEY);
  return v === "accepted" || v === "declined" ? v : null;
}

/**
 * Minimal cookie/analytics consent banner. Analytics only loads after
 * "accepted" (see Analytics.tsx, which listens for the consent event).
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
  }, []);

  function decide(value: ConsentValue) {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent("sundowner-consent", { detail: value }));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-line bg-char/95 p-4 backdrop-blur sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-sm sm:rounded-2xl sm:border"
    >
      <p className="text-sm leading-relaxed text-cream-2">
        {en.cookies.message}{" "}
        <Link href="/privacy" className="underline hover:text-gold-lt">
          {en.cookies.learnMore}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => decide("accepted")}
          className="min-h-11 flex-1 rounded-full bg-gold px-4 text-sm font-semibold text-night hover:bg-gold-lt"
        >
          {en.cookies.accept}
        </button>
        <button
          type="button"
          onClick={() => decide("declined")}
          className="min-h-11 flex-1 rounded-full border border-cream/30 px-4 text-sm font-semibold text-cream hover:border-gold"
        >
          {en.cookies.decline}
        </button>
      </div>
    </div>
  );
}
