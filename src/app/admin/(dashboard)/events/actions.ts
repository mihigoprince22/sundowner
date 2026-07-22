"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { events } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/auth";

const eventSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(120),
  description: z.string().trim().min(2, "Description is required.").max(1000),
  schedule: z.string().trim().max(120).optional().or(z.literal("")),
  datetime: z.string().trim().optional().or(z.literal("")),
  imageUrl: z.string().trim().min(1, "Image URL is required.").max(500),
  isRecurring: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export type EventFormResult =
  | { ok: true }
  | { ok: false; error: string };

function parse(formData: FormData) {
  return eventSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    schedule: formData.get("schedule") ?? "",
    datetime: formData.get("datetime") ?? "",
    imageUrl: formData.get("imageUrl"),
    isRecurring: formData.get("isRecurring") === "on",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
}

export async function createEvent(
  _prev: EventFormResult | null,
  formData: FormData,
): Promise<EventFormResult> {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false, error: "Database not connected." };

  const parsed = parse(formData);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
  const d = parsed.data;

  await db.insert(events).values({
    title: d.title,
    description: d.description,
    schedule: d.schedule || null,
    datetime: d.datetime ? new Date(d.datetime) : null,
    imageUrl: d.imageUrl,
    isRecurring: d.isRecurring,
    sortOrder: d.sortOrder,
  });

  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/");
  return { ok: true };
}

export async function updateEvent(
  id: string,
  _prev: EventFormResult | null,
  formData: FormData,
): Promise<EventFormResult> {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false, error: "Database not connected." };

  const parsed = parse(formData);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
  const d = parsed.data;

  await db
    .update(events)
    .set({
      title: d.title,
      description: d.description,
      schedule: d.schedule || null,
      datetime: d.datetime ? new Date(d.datetime) : null,
      imageUrl: d.imageUrl,
      isRecurring: d.isRecurring,
      sortOrder: d.sortOrder,
    })
    .where(eq(events.id, id));

  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false as const, error: "Database not connected." };

  await db.delete(events).where(eq(events.id, id));
  revalidatePath("/admin/events");
  revalidatePath("/events");
  revalidatePath("/");
  return { ok: true as const };
}
