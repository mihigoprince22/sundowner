"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";
import { submitReservation, type ReservationResult } from "@/app/reservations/actions";

const fieldBase =
  "min-h-11 w-full rounded-xl border border-line bg-char px-4 text-cream placeholder:text-smoke focus:border-gold";
const labelBase = "mb-1.5 block text-sm font-semibold text-cream-2";

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="mt-1 text-sm font-semibold text-terra">
      {msg}
    </p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="ember" size="lg" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Sending…" : "Request reservation"}
    </Button>
  );
}

export function ReservationForm() {
  const [state, formAction] = useActionState<ReservationResult | null, FormData>(
    submitReservation,
    null,
  );

  const errors = state && !state.ok ? state.errors : {};

  // Today's date (min for the date picker), in the user's locale timezone.
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (state?.ok) {
    return (
      <div className="rounded-2xl border border-gold/40 bg-char p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15">
          <svg className="h-7 w-7 text-gold-lt" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="mt-4 font-display text-2xl font-semibold text-cream">
          Request received.
        </h2>
        <p className="mx-auto mt-2 max-w-[42ch] text-cream-2/85">
          {state.savedToDb
            ? "We've got your request — our team will confirm shortly. "
            : "Send it to us on WhatsApp to lock it in — we'll confirm right back. "}
          <span className="text-smoke">({state.summary})</span>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={state.whatsappUrl} variant="gold" size="lg" target="_blank" rel="noopener noreferrer">
            Confirm on WhatsApp
          </Button>
          <Button href="/menu" variant="outline" size="lg">
            Browse the menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="rounded-2xl border border-line bg-char/50 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="res-name" className={labelBase}>Name</label>
          <input id="res-name" name="name" type="text" autoComplete="name" required className={fieldBase} placeholder="Your name" />
          <FieldError msg={errors.name} />
        </div>
        <div>
          <label htmlFor="res-phone" className={labelBase}>Phone / WhatsApp</label>
          <input id="res-phone" name="phone" type="tel" autoComplete="tel" required className={fieldBase} placeholder="0788 123 456" />
          <FieldError msg={errors.phone} />
        </div>
        <div>
          <label htmlFor="res-date" className={labelBase}>Date</label>
          <input id="res-date" name="date" type="date" required min={minDate} className={fieldBase} />
          <FieldError msg={errors.date} />
        </div>
        <div>
          <label htmlFor="res-time" className={labelBase}>Time</label>
          <input id="res-time" name="time" type="time" required className={fieldBase} />
          <FieldError msg={errors.time} />
        </div>
        <div>
          <label htmlFor="res-party" className={labelBase}>Party size</label>
          <input id="res-party" name="partySize" type="number" inputMode="numeric" min={1} max={50} defaultValue={2} required className={fieldBase} />
          <FieldError msg={errors.partySize} />
        </div>
        <div>
          <label htmlFor="res-type" className={labelBase}>Occasion</label>
          <select id="res-type" name="type" defaultValue="table" className={`${fieldBase} appearance-none`}>
            <option value="table">Table booking</option>
            <option value="event">Event / group</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="res-notes" className={labelBase}>Anything else? <span className="font-normal text-smoke">(optional)</span></label>
          <textarea id="res-notes" name="notes" rows={3} className={`${fieldBase} min-h-24 py-3`} placeholder="Birthday, seating preference, dietary notes…" />
          <FieldError msg={errors.notes} />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <p className="text-xs text-smoke">
          No payment needed — you settle the bill in person, as always.
        </p>
      </div>
    </form>
  );
}
