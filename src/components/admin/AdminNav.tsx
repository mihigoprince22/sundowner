"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SunMark } from "@/components/ui/SunMark";
import { signOut } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/menu", label: "Menu" },
  { href: "/admin/reservations", label: "Reservations" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/subscribers", label: "Subscribers" },
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <header className="rounded-2xl border border-line bg-char p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="flex items-center gap-2" aria-label="Admin home">
          <SunMark className="h-7 w-7" />
          <span className="font-display text-lg font-semibold">
            Sundowner <span className="text-smoke">Admin</span>
          </span>
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-smoke sm:inline">{email}</span>
          <Link href="/" className="text-cream-2 hover:text-gold-lt">
            View site
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-line px-3 py-1.5 font-semibold text-cream-2 hover:border-gold hover:text-gold-lt"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>

      <nav className="mt-4 flex flex-wrap gap-2" aria-label="Admin sections">
        {links.map((l) => {
          const active =
            l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                active
                  ? "bg-amber text-after-dark"
                  : "border border-line text-cream-2 hover:border-gold hover:text-gold-lt"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
