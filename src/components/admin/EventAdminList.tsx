"use client";

import { useState, useTransition } from "react";
import { EventForm } from "./EventForm";
import { deleteEvent } from "@/app/admin/(dashboard)/events/actions";
import type { EventRow } from "@/db/schema";

export function EventAdminList({ events }: { events: EventRow[] }) {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function remove(id: string, title: string) {
    if (!confirm(`Delete “${title}”? This can't be undone.`)) return;
    startTransition(async () => {
      await deleteEvent(id);
    });
  }

  return (
    <div>
      <div className="mb-6">
        {adding ? (
          <div className="rounded-2xl border border-gold/40 bg-char p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-gold-lt">New event</h2>
              <button onClick={() => setAdding(false)} className="text-sm text-smoke hover:text-cream">Cancel</button>
            </div>
            <EventForm onDone={() => setAdding(false)} />
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="min-h-11 rounded-full bg-amber px-6 text-sm font-semibold text-after-dark hover:bg-ember hover:text-ivory"
          >
            + Add event
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <p className="rounded-2xl border border-line bg-char p-8 text-center text-smoke">
          No events yet.
        </p>
      ) : (
        <div className="space-y-3">
          {events.map((ev) => (
            <div key={ev.id} className={`rounded-2xl border border-line bg-char p-5 ${pending ? "opacity-60" : ""}`}>
              {editingId === ev.id ? (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold text-gold-lt">Edit event</h2>
                    <button onClick={() => setEditingId(null)} className="text-sm text-smoke hover:text-cream">Cancel</button>
                  </div>
                  <EventForm event={ev} onDone={() => setEditingId(null)} />
                </div>
              ) : (
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-cream">
                      {ev.title}
                      {ev.isRecurring && (
                        <span className="ml-2 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-lt">
                          Recurring
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm text-gold-lt">
                      {ev.schedule ?? (ev.datetime ? new Date(ev.datetime).toLocaleString() : "")}
                    </p>
                    <p className="mt-1 max-w-[60ch] text-sm text-smoke">{ev.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(ev.id)}
                      className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-cream-2 hover:border-gold hover:text-gold-lt"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => remove(ev.id, ev.title)}
                      disabled={pending}
                      className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-terra hover:border-terra disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
