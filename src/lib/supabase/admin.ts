import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "./config";

/**
 * Service-role Supabase client — bypasses RLS. SERVER ONLY, and only ever used
 * after the caller has been confirmed as an authenticated admin
 * (see requireAdmin in ./auth). Used for Storage uploads (gallery images).
 * Returns null when the service role key or URL is not configured.
 */
export function createSupabaseAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!supabaseUrl || !serviceKey) return null;

  return createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/** Supabase Storage bucket for gallery uploads. */
export const GALLERY_BUCKET = "gallery";
