"use client";

import Image from "next/image";
import { useActionState, useTransition } from "react";
import {
  deleteGalleryImage,
  uploadGalleryImage,
  type GalleryResult,
} from "@/app/admin/(dashboard)/gallery/actions";
import type { GalleryImageRow } from "@/db/schema";

const field =
  "min-h-11 w-full rounded-xl border border-line bg-night px-3 text-sm text-cream placeholder:text-smoke focus:border-gold";
const label = "mb-1 block text-xs font-semibold uppercase tracking-wider text-smoke";

export function GalleryAdmin({ images }: { images: GalleryImageRow[] }) {
  const [state, formAction] = useActionState<GalleryResult | null, FormData>(
    uploadGalleryImage,
    null,
  );
  const [pending, startTransition] = useTransition();

  function remove(id: string, url: string) {
    if (!confirm("Remove this image?")) return;
    startTransition(async () => {
      await deleteGalleryImage(id, url);
    });
  }

  return (
    <div>
      <form
        action={formAction}
        className="grid gap-3 rounded-2xl border border-line bg-char p-5 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <label className={label} htmlFor="g-file">Image (JPEG/PNG/WebP/AVIF, ≤5 MB)</label>
          <input id="g-file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required className={`${field} py-2`} />
        </div>
        <div>
          <label className={label} htmlFor="g-cat">Category</label>
          <input id="g-cat" name="category" required placeholder="The grill" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="g-order">Sort order</label>
          <input id="g-order" name="sortOrder" type="number" min={0} defaultValue={0} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="g-alt">Alt text (describe the photo)</label>
          <input id="g-alt" name="alt" required placeholder="Goat ribs on the open grill at dusk" className={field} />
        </div>
        {state && !state.ok && (
          <p role="alert" className="text-sm font-semibold text-terra sm:col-span-2">{state.error}</p>
        )}
        {state?.ok && (
          <p className="text-sm font-semibold text-gold-lt sm:col-span-2">Uploaded.</p>
        )}
        <div className="sm:col-span-2">
          <button type="submit" className="min-h-11 rounded-full bg-amber px-6 text-sm font-semibold text-after-dark hover:bg-ember hover:text-ivory">
            Upload image
          </button>
        </div>
      </form>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img) => (
          <figure key={img.id} className={`overflow-hidden rounded-xl border border-line bg-char ${pending ? "opacity-60" : ""}`}>
            <div className="relative aspect-square">
              <Image src={img.url} alt={img.alt} fill sizes="(max-width:640px) 50vw, 25vw" className="object-cover" />
            </div>
            <figcaption className="p-2.5">
              <p className="truncate text-xs font-semibold text-cream">{img.category}</p>
              <p className="truncate text-[11px] text-smoke">{img.alt}</p>
              <button
                onClick={() => remove(img.id, img.url)}
                disabled={pending}
                className="mt-1.5 text-[11px] font-semibold text-terra hover:underline disabled:opacity-50"
              >
                Remove
              </button>
            </figcaption>
          </figure>
        ))}
      </div>
      {images.length === 0 && (
        <p className="mt-6 rounded-2xl border border-line bg-char p-8 text-center text-smoke">
          No images yet. Upload the first one above.
        </p>
      )}
    </div>
  );
}
