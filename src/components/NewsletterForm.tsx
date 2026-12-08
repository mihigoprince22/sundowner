"use client";

import { useState } from "react";
import { en } from "@/lib/i18n/en";

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Dark-roast footer newsletter signup form.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setMessage(en.newsletter.invalidEmail);
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage(en.newsletter.consentRequired);
      return;
    }

    setStatus("submitting");
    setMessage(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setMessage(en.newsletter.success);
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setMessage(en.newsletter.error);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="font-display text-lg italic text-amber">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          {en.newsletter.emailLabel}
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={en.newsletter.emailPlaceholder}
          className="min-h-12 flex-1 rounded-full border border-ivory/25 bg-[#2E1B13] px-5 text-sm text-ivory placeholder:text-ivory/50 focus:border-amber"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="min-h-12 cursor-pointer rounded-full bg-amber px-7 text-xs font-semibold uppercase tracking-[0.16em] text-after-dark transition-colors hover:bg-ember hover:text-ivory disabled:opacity-50"
        >
          {status === "submitting" ? "…" : en.newsletter.submit}
        </button>
      </div>
      <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs leading-[1.55] text-ivory/75">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-amber"
        />
        {en.newsletter.consent}
      </label>
      {status === "error" && message && (
        <p role="alert" className="mt-2 text-xs font-semibold text-amber">
          ⚠ {message}
        </p>
      )}
    </form>
  );
}
