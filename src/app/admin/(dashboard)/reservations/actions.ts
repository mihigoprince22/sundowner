"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { reservations } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/auth";

export async function setReservationStatus(
  id: string,
  status: "pending" | "confirmed" | "cancelled",
) {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false as const, error: "Database not connected." };

  await db.update(reservations).set({ status }).where(eq(reservations.id, id));
  revalidatePath("/admin/reservations");
  revalidatePath("/admin");
  return { ok: true as const };
}
