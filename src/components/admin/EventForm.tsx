"use client";

import { useActionState } from "react";
import { createEvent, updateEvent, type EventFormResult } from "@/app/admin/(dashboard)/events/actions";
import type { EventRow } from "@/db/schema";

const field =
  "min-h-11 w-full rounded-xl border border-line bg-night px-3 text-sm text-cream placeholder:text-smoke focus:border-gold";
const label = "mb-1 block text-xs font-semibold uppercase tracking-wider text-smoke";

/** Create (no `event`) or edit (with `event`) form. */
export function EventForm({ event, onDone }: { event?: EventRow; onDone?: () => void }) {
  const action = event
    ? updateEvent.bind(null, event.id)
    : createEvent;
  const [state, formAction] = useActionState<EventFormResult | null, FormData>(
    async (prev, fd) => {
      const res = await action(prev, fd);
      if (res.ok) onDone?.();
      return res;
    },
    null,
  );

  const dtValue = event?.datetime
    ? new Date(event.datetime).toISOString().slice(0, 16)
    : "";

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className={label} htmlFor="ev-title">Title</label>
        <input id="ev-title" name="title" defaultValue={event?.title} required className={field} />
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="ev-desc">Description</label>
        <textarea id="ev-desc" name="description" defaultValue={event?.description} required rows={2} className={`${field} min-h-16 py-2`} />
      </div>
      <div>
        <label className={label} htmlFor="ev-schedule">Schedule line (recurring)</label>
        <input id="ev-schedule" name="schedule" defaultValue={event?.schedule ?? ""} placeholder="Every Friday · 9 PM" className={field} />
      </div>
      <div>
        <label className={label} htmlFor="ev-datetime">Date &amp; time (one-off)</label>
        <input id="ev-datetime" name="datetime" type="datetime-local" defaultValue={dtValue} className={field} />
      </div>
      <div>
        <label className={label} htmlFor="ev-image">Image URL</label>
        <input id="ev-image" name="imageUrl" defaultValue={event?.imageUrl ?? "/images/events/friday-hiphop.svg"} required className={field} />
      </div>
      <div>
        <label className={label} htmlFor="ev-order">Sort order</label>
        <input id="ev-order" name="sortOrder" type="number" min={0} defaultValue={event?.sortOrder ?? 0} className={field} />
      </div>
      <label className="flex items-center gap-2 text-sm text-cream-2 sm:col-span-2">
        <input type="checkbox" name="isRecurring" defaultChecked={event?.isRecurring ?? true} className="h-4 w-4 accent-gold" />
        Recurring event (show schedule line instead of a date)
      </label>

      {state && !state.ok && (
        <p role="alert" className="text-sm font-semibold text-terra sm:col-span-2">{state.error}</p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="min-h-11 rounded-full bg-amber px-6 text-sm font-semibold text-after-dark hover:bg-ember hover:text-ivory">
          {event ? "Save changes" : "Add event"}
        </button>
      </div>
    </form>
  );
}
