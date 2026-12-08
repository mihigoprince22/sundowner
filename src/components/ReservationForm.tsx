"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  submitReservation,
  type ReservationResult,
} from "@/app/reservations/actions";
import { Button } from "@/components/ui/Button";
import { useVenue } from "@/components/VenueContext";
import { venues, type VenueId } from "@/data/venues";

const fieldBase =
  "min-h-11 w-full rounded-xl border border-border-strong bg-ivory px-4 text-sm text-espresso placeholder:text-muted/65 focus:border-amber";
const labelBase =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-espresso";

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="mt-1 text-xs font-semibold text-ember">
      ⚠ {msg}
    </p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="amber"
      size="lg"
      disabled={pending}
      className="w-full sm:w-auto"
    >
      {pending ? "Sending…" : "Request reservation"}
    </Button>
  );
}

export function ReservationForm() {
  const { venueId, setVenueId, venue } = useVenue();
  const [state, formAction] = useActionState<ReservationResult | null, FormData>(
    submitReservation,
    null,
  );

  const errors = state && !state.ok ? state.errors : {};

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (state?.ok) {
    return (
      <div className="rounded-3xl border border-amber bg-sand/70 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber/25 text-espresso">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path
              d="M20 6 9 17l-5-5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-espresso">
          Reservation Request Ready
        </h2>
        <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-[1.55] text-muted">
          {state.savedToDb
            ? "Your request is logged with our desk — tap below to confirm instantly on WhatsApp too. "
            : "Send it to our reservations desk on WhatsApp to lock in your table right away. "}
          <span className="font-semibold text-espresso">({state.summary})</span>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            href={state.whatsappUrl}
            variant="amber"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirm on WhatsApp
          </Button>
          <Button href="/menu" variant="outline" size="lg">
            Browse the Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      className="rounded-3xl border border-border-warm bg-sand/65 p-6 shadow-xs sm:p-8"
    >
      {/* Synchronized Dual-Venue Selector */}
      <fieldset className="mb-6">
        <legend className={labelBase}>Select Sundowner Location</legend>
        <input type="hidden" name="venue" value={venueId} />
        <div className="grid gap-2.5 sm:grid-cols-2">
          {venues.map((v) => {
            const active = v.id === venueId;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={active}
                onClick={() => setVenueId(v.id as VenueId)}
                className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                  active
                    ? "border-2 border-espresso bg-ivory shadow-2xs"
                    : "border-border-warm bg-ivory/60 text-muted hover:border-amber"
                }`}
              >
                <span className="block text-sm font-bold text-espresso">
                  {v.name}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {v.address.line1}, {v.address.neighbourhood}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted">
          Hours ({venue.shortName}): {venue.hours.display}
        </p>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="res-name" className={labelBase}>
            Name
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={fieldBase}
            placeholder="Your full name"
          />
          <FieldError msg={errors.name} />
        </div>

        <div>
          <label htmlFor="res-phone" className={labelBase}>
            Phone / WhatsApp
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className={fieldBase}
            placeholder="+250 788 123 456"
          />
          <FieldError msg={errors.phone} />
        </div>

        <div>
          <label htmlFor="res-date" className={labelBase}>
            Date
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={minDate}
            className={fieldBase}
          />
          <FieldError msg={errors.date} />
        </div>

        <div>
          <label htmlFor="res-time" className={labelBase}>
            Time
          </label>
          <input
            id="res-time"
            name="time"
            type="time"
            required
            className={fieldBase}
          />
          <FieldError msg={errors.time} />
        </div>

        <div>
          <label htmlFor="res-party" className={labelBase}>
            Party Size
          </label>
          <input
            id="res-party"
            name="partySize"
            type="number"
            inputMode="numeric"
            min={1}
            max={50}
            defaultValue={2}
            required
            className={fieldBase}
          />
          <FieldError msg={errors.partySize} />
        </div>

        <div>
          <label htmlFor="res-type" className={labelBase}>
            Occasion
          </label>
          <select
            id="res-type"
            name="type"
            defaultValue="table"
            className={fieldBase}
          >
            <option value="table">Table Booking (Patio / Dining)</option>
            <option value="event">Group / Private Event / Catering</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="res-notes" className={labelBase}>
            Seating, Nyama Choma Pre-Prep or Catering Notes{" "}
            <span className="font-normal lowercase tracking-normal text-muted">
              (optional)
            </span>
          </label>
          <textarea
            id="res-notes"
            name="notes"
            rows={3}
            className={`${fieldBase} min-h-24 py-3`}
            placeholder="Garden patio table, birthday cake, pre-roast goat ribs, or BK Arena pre-concert group…"
          />
          <FieldError msg={errors.notes} />
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <p className="text-xs leading-[1.55] text-muted">
          No upfront deposit — you settle your bill at the table, as always.
        </p>
      </div>
    </form>
  );
}
