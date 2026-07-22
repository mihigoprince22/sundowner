/**
 * Whether Supabase is configured. When false, the app falls back to Phase 1
 * static data and WhatsApp flows — so the site stays fully functional and
 * deployable with no backend, exactly as in Phase 1.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured =
  supabaseUrl.length > 0 && supabaseAnonKey.length > 0;

/** DB (Drizzle) is configured separately via DATABASE_URL (server-only). */
export const isDbConfigured = (): boolean =>
  (process.env.DATABASE_URL ?? "").length > 0;
