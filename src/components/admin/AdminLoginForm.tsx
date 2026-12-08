"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // Full navigation so the server layout picks up the new session cookie.
    router.refresh();
    window.location.assign("/admin");
  }

  const field =
    "min-h-11 w-full rounded-xl border border-line bg-night px-4 text-cream placeholder:text-smoke focus:border-gold";

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-cream-2">
        Email
      </label>
      <input
        id="email"
        type="email"
        autoComplete="username"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={field}
        placeholder="you@sundowner.rw"
      />

      <label htmlFor="password" className="mb-1.5 mt-4 block text-sm font-semibold text-cream-2">
        Password
      </label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={field}
        placeholder="••••••••"
      />

      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-terra">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 min-h-11 w-full rounded-full bg-amber px-5 font-semibold text-after-dark transition-colors hover:bg-ember hover:text-ivory disabled:opacity-50"
      >
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
