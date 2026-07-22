"use server";

import { getDb } from "@/db";
import { reservations } from "@/db/schema";
import { reservationSchema } from "@/lib/validation";
import { site, whatsappLink } from "@/data/site";

export type ReservationResult =
  | { ok: true; savedToDb: boolean; whatsappUrl: string; summary: string }
  | { ok: false; errors: Record<string, string> };

/**
 * Handle a reservation request. Validates input, stores it in the database
 * when configured (status "pending" for staff to confirm), and always returns
 * a pre-filled WhatsApp link so the guest can confirm instantly — matching how
 * Sundowner works today. No payment is taken.
 */
export async function submitReservation(
  _prev: ReservationResult | null,
  formData: FormData,
): Promise<ReservationResult> {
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
  const summary = `${r.partySize} ${r.partySize === 1 ? "guest" : "guests"} · ${r.date} at ${r.time}`;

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
        notes: r.notes || null,
      });
      savedToDb = true;
    } catch (err) {
      // Don't fail the guest — fall through to the WhatsApp path.
      console.error("[reservation] DB insert failed:", err);
    }
  }

  const message =
    `Hi ${site.name}! I'd like to reserve a ${r.type}.\n` +
    `Name: ${r.name}\nDate: ${r.date}\nTime: ${r.time}\n` +
    `Party size: ${r.partySize}` +
    (r.notes ? `\nNotes: ${r.notes}` : "");

  return {
    ok: true,
    savedToDb,
    whatsappUrl: whatsappLink(message),
    summary,
  };
}
