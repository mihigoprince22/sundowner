import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { reservations } from "@/db/schema";
import { DbNotice } from "@/components/admin/DbNotice";
import { ReservationRow } from "@/components/admin/ReservationRow";

export default async function AdminReservationsPage() {
  const db = getDb();
  if (!db) return <DbNotice />;

  const rows = await db
    .select()
    .from(reservations)
    .orderBy(desc(reservations.createdAt));

  const pending = rows.filter((r) => r.status === "pending");
  const rest = rows.filter((r) => r.status !== "pending");

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Reservations</h1>
      <p className="mt-1 text-smoke">
        Newest first. Confirm or cancel, and message the guest on WhatsApp.
      </p>

      {rows.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-line bg-char p-8 text-center text-smoke">
          No reservations yet.
        </p>
      ) : (
        <div className="mt-6 space-y-6">
          {pending.length > 0 && (
            <section>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-terra">
                Needs action ({pending.length})
              </h2>
              <div className="space-y-3">
                {pending.map((r) => (
                  <ReservationRow key={r.id} {...serialize(r)} />
                ))}
              </div>
            </section>
          )}
          {rest.length > 0 && (
            <section>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-smoke">
                Handled
              </h2>
              <div className="space-y-3">
                {rest.map((r) => (
                  <ReservationRow key={r.id} {...serialize(r)} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function serialize(r: typeof reservations.$inferSelect) {
  return {
    id: r.id,
    name: r.name,
    phone: r.phone,
    date: r.date,
    time: r.time,
    partySize: r.partySize,
    type: r.type,
    notes: r.notes,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
  };
}
