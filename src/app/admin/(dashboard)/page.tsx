import Link from "next/link";
import { count, eq } from "drizzle-orm";
import { getDb } from "@/db";
import {
  events,
  galleryImages,
  menuItems,
  reservations,
  subscribers,
} from "@/db/schema";
import { DbNotice } from "@/components/admin/DbNotice";

export default async function AdminOverviewPage() {
  const db = getDb();
  if (!db) return <DbNotice />;

  const [items, resv, pendingResv, subs, evts, gallery] = await Promise.all([
    db.select({ n: count() }).from(menuItems),
    db.select({ n: count() }).from(reservations),
    db.select({ n: count() }).from(reservations).where(eq(reservations.status, "pending")),
    db.select({ n: count() }).from(subscribers),
    db.select({ n: count() }).from(events),
    db.select({ n: count() }).from(galleryImages),
  ]);

  const stats = [
    { label: "Pending reservations", value: pendingResv[0].n, href: "/admin/reservations", accent: true },
    { label: "Reservations (all)", value: resv[0].n, href: "/admin/reservations" },
    { label: "Menu items", value: items[0].n, href: "/admin/menu" },
    { label: "Events", value: evts[0].n, href: "/admin/events" },
    { label: "Gallery images", value: gallery[0].n, href: "/admin/gallery" },
    { label: "Subscribers", value: subs[0].n, href: "/admin/subscribers" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Overview</h1>
      <p className="mt-1 text-smoke">Everything at a glance.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`rounded-2xl border bg-char p-6 transition-colors hover:border-gold ${
              s.accent && s.value > 0 ? "border-gold/50" : "border-line"
            }`}
          >
            <p className="text-sm font-semibold text-smoke">{s.label}</p>
            <p className="mt-2 font-display text-4xl font-semibold text-gold-lt">
              {s.value}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
