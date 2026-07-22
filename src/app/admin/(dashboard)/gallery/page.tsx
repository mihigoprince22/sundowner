import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { galleryImages } from "@/db/schema";
import { DbNotice } from "@/components/admin/DbNotice";
import { GalleryAdmin } from "@/components/admin/GalleryAdmin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export default async function AdminGalleryPage() {
  const db = getDb();
  if (!db) return <DbNotice />;

  const rows = await db.select().from(galleryImages).orderBy(asc(galleryImages.sortOrder));
  const storageReady = createSupabaseAdminClient() !== null;

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Gallery</h1>
      <p className="mt-1 text-smoke">
        Upload real photos to replace the placeholders on the Gallery page.
      </p>
      {!storageReady && (
        <p className="mt-4 rounded-xl border border-terra/40 bg-terra/10 p-4 text-sm text-cream-2">
          Uploads need <code>SUPABASE_SERVICE_ROLE_KEY</code> and a public
          <code> gallery</code> storage bucket (see README).
        </p>
      )}
      <div className="mt-6">
        <GalleryAdmin images={rows} />
      </div>
    </div>
  );
}
