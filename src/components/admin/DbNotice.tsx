/**
 * Shown on admin pages when Supabase auth is configured but the Postgres
 * connection (DATABASE_URL) isn't — so staff see a clear next step instead of
 * an empty screen or an error.
 */
export function DbNotice() {
  return (
    <div className="rounded-2xl border border-terra/40 bg-terra/10 p-6 text-cream-2">
      <h2 className="font-display text-xl font-semibold text-gold-lt">
        Database not connected
      </h2>
      <p className="mt-2 max-w-[60ch] text-sm leading-relaxed">
        You&apos;re signed in, but <code>DATABASE_URL</code> isn&apos;t set, so
        there&apos;s no data to manage yet. Add the Supabase Postgres connection
        string to your environment and run the migration &amp; seed (see the
        README, &ldquo;Phase 2 setup&rdquo;). Everything here will light up once
        it&apos;s connected.
      </p>
    </div>
  );
}
