import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { subscribers } from "@/db/schema";
import { DbNotice } from "@/components/admin/DbNotice";

export default async function AdminSubscribersPage() {
  const db = getDb();
  if (!db) return <DbNotice />;

  const rows = await db.select().from(subscribers).orderBy(desc(subscribers.createdAt));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Subscribers</h1>
          <p className="mt-1 text-smoke">
            {rows.length} {rows.length === 1 ? "person" : "people"} on the list.
          </p>
        </div>
        {rows.length > 0 && (
          <a
            href="/admin/subscribers/export"
            className="min-h-11 rounded-full bg-gold px-5 text-sm font-semibold leading-[2.75rem] text-night hover:bg-gold-lt"
          >
            Download CSV
          </a>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-line bg-char p-8 text-center text-smoke">
          No subscribers yet.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-char text-xs uppercase tracking-wider text-smoke">
              <tr>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Signed up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((s) => (
                <tr key={s.id} className="bg-night/40">
                  <td className="px-4 py-3 text-cream">{s.email}</td>
                  <td className="px-4 py-3 text-cream-2">{s.phone ?? "—"}</td>
                  <td className="px-4 py-3 text-smoke">
                    {new Date(s.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
