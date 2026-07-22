import type { Metadata } from "next";
import Link from "next/link";
import { SunMark } from "@/components/ui/SunMark";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Staff login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="hero-glow flex min-h-[80svh] flex-col items-center justify-center px-5 py-16">
      <Link href="/" className="mb-8 flex items-center gap-2.5" aria-label="Sundowner — home">
        <SunMark className="h-9 w-9" />
        <span className="font-display text-2xl font-semibold">
          Sun<em className="italic text-gold-lt">downer</em>
        </span>
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-line bg-char p-8">
        <h1 className="font-display text-2xl font-semibold text-cream">Staff login</h1>
        <p className="mt-1 text-sm text-smoke">Sundowner team access only.</p>

        {isSupabaseConfigured ? (
          <AdminLoginForm />
        ) : (
          <div className="mt-6 rounded-xl border border-terra/40 bg-terra/10 p-4 text-sm text-cream-2">
            <p className="font-semibold text-gold-lt">Admin isn&apos;t connected yet.</p>
            <p className="mt-1">
              Set the Supabase environment variables (see <code>.env.example</code> and
              the README) to enable staff login and the dashboard.
            </p>
          </div>
        )}
      </div>

      <Link href="/" className="mt-8 text-sm text-smoke hover:text-gold-lt">
        ← Back to the site
      </Link>
    </div>
  );
}
