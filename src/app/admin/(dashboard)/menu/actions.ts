"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { menuItems } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/auth";

/** Toggle an item's stock availability (the review-driven out-of-stock fix). */
export async function setItemAvailability(id: string, isAvailable: boolean) {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false as const, error: "Database not connected." };

  await db.update(menuItems).set({ isAvailable }).where(eq(menuItems.id, id));
  revalidatePath("/admin/menu");
  revalidatePath("/menu");
  return { ok: true as const };
}

/** Set an item's price (RWF). Pass null to mark it "ask" / to-confirm. */
export async function setItemPrice(id: string, priceRwf: number | null) {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false as const, error: "Database not connected." };

  if (priceRwf !== null && (!Number.isFinite(priceRwf) || priceRwf < 0)) {
    return { ok: false as const, error: "Enter a valid price." };
  }

  await db.update(menuItems).set({ priceRwf }).where(eq(menuItems.id, id));
  revalidatePath("/admin/menu");
  revalidatePath("/menu");
  return { ok: true as const };
}
