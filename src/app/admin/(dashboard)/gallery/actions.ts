"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { galleryImages } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient, GALLERY_BUCKET } from "@/lib/supabase/admin";

export type GalleryResult = { ok: true } | { ok: false; error: string };

const metaSchema = z.object({
  category: z.string().trim().min(1, "Category is required.").max(60),
  alt: z.string().trim().min(3, "Describe the photo (alt text).").max(200),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function uploadGalleryImage(
  _prev: GalleryResult | null,
  formData: FormData,
): Promise<GalleryResult> {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false, error: "Database not connected." };

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return {
      ok: false,
      error: "Storage isn't configured (set SUPABASE_SERVICE_ROLE_KEY).",
    };
  }

  const meta = metaSchema.safeParse({
    category: formData.get("category"),
    alt: formData.get("alt"),
    sortOrder: formData.get("sortOrder") ?? 0,
  });
  if (!meta.success) return { ok: false, error: meta.error.issues[0].message };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "Choose an image to upload." };
  }
  if (file.size > MAX_BYTES) return { ok: false, error: "Image must be under 5 MB." };
  if (!ALLOWED.includes(file.type)) {
    return { ok: false, error: "Use a JPEG, PNG, WebP or AVIF image." };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await admin.storage
    .from(GALLERY_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });
  if (uploadError) return { ok: false, error: `Upload failed: ${uploadError.message}` };

  const { data } = admin.storage.from(GALLERY_BUCKET).getPublicUrl(path);

  await db.insert(galleryImages).values({
    url: data.publicUrl,
    category: meta.data.category,
    alt: meta.data.alt,
    sortOrder: meta.data.sortOrder,
  });

  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  return { ok: true };
}

export async function deleteGalleryImage(id: string, url: string) {
  await requireAdmin();
  const db = getDb();
  if (!db) return { ok: false as const, error: "Database not connected." };

  // Best-effort remove the stored object (only if it lives in our bucket).
  const admin = createSupabaseAdminClient();
  if (admin) {
    const marker = `/${GALLERY_BUCKET}/`;
    const idx = url.indexOf(marker);
    if (idx !== -1) {
      const path = url.slice(idx + marker.length);
      await admin.storage.from(GALLERY_BUCKET).remove([path]);
    }
  }

  await db.delete(galleryImages).where(eq(galleryImages.id, id));
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  return { ok: true as const };
}
