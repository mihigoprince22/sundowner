import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { subscribers } from "@/db/schema";
import { getSessionUser } from "@/lib/supabase/server";

/** CSV export of newsletter subscribers. Admin-only. */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const db = getDb();
  if (!db) return new Response("Database not connected", { status: 503 });

  const rows = await db.select().from(subscribers).orderBy(desc(subscribers.createdAt));

  const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const header = "email,phone,consent,created_at";
  const body = rows
    .map((s) =>
      [
        escape(s.email),
        escape(s.phone ?? ""),
        s.consent ? "true" : "false",
        escape(s.createdAt.toISOString()),
      ].join(","),
    )
    .join("\n");

  return new Response(`${header}\n${body}\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="sundowner-subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
