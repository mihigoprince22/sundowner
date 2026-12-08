"use server";

import { getDb } from "@/db";
import { reservations } from "@/db/schema";
import { getVenueById, venueWhatsappLink, type VenueId } from "@/data/venues";
import { reservationSchema } from "@/lib/validation";

export type ReservationResult =
  | { ok: true; savedToDb: boolean; whatsappUrl: string; summary: string }
  | { ok: false; errors: Record<string, string> };

/**
 * Handle a dual-venue reservation request. Validates input, stores it in
 * Supabase Postgres when configured, and always returns a pre-filled WhatsApp
 * confirmation link routed to +250 787 395 868 with the selected venue.
 */
export async function submitReservation(
  _prev: ReservationResult | null,
  formData: FormData,
): Promise<ReservationResult> {
  const rawVenue = String(formData.get("venue") ?? "kimihurura");
  const venueId: VenueId = rawVenue === "bk-arena" ? "bk-arena" : "kimihurura";
  const venue = getVenueById(venueId);

  const parsed = reservationSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    date: formData.get("date"),
    time: formData.get("time"),
    partySize: formData.get("partySize"),
    type: formData.get("type") ?? "table",
    notes: formData.get("notes") ?? "",
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { ok: false, errors };
  }

  const r = parsed.data;
  const summary = `${venue.shortName} · ${r.partySize} ${
    r.partySize === 1 ? "guest" : "guests"
  } · ${r.date} at ${r.time}`;

  const combinedNotes = `[Venue: ${venue.pillLabel}]${
    r.notes ? ` ${r.notes}` : ""
  }`;

  let savedToDb = false;
  const db = getDb();
  if (db) {
    try {
      await db.insert(reservations).values({
        name: r.name,
        phone: r.phone,
        date: r.date,
        time: r.time,
        partySize: r.partySize,
        type: r.type,
        notes: combinedNotes,
      });
      savedToDb = true;
    } catch (err) {
      console.error("[reservation] DB insert failed:", err);
    }
  }

  const message =
    `Hi ${venue.name}! I'd like to reserve a ${
      r.type === "event" ? "group / event booking" : "table"
    }.\n` +
    `Venue: ${venue.pillLabel}\n` +
    `Name: ${r.name}\n` +
    `Phone: ${r.phone}\n` +
    `Date: ${r.date}\n` +
    `Time: ${r.time}\n` +
    `Party size: ${r.partySize}` +
    (r.notes ? `\nNotes: ${r.notes}` : "");

  return {
    ok: true,
    savedToDb,
    whatsappUrl: venueWhatsappLink(message, venueId),
    summary,
  };
}
