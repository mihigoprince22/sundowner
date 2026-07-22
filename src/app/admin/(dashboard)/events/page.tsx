import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { events } from "@/db/schema";
import { DbNotice } from "@/components/admin/DbNotice";
import { EventAdminList } from "@/components/admin/EventAdminList";

export default async function AdminEventsPage() {
  const db = getDb();
  if (!db) return <DbNotice />;

  const rows = await db.select().from(events).orderBy(asc(events.sortOrder));

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Events</h1>
      <p className="mt-1 text-smoke">
        These show on the Events page and the home teaser. Recurring events use a
        schedule line; one-off events use a date.
      </p>
      <div className="mt-6">
        <EventAdminList events={rows} />
      </div>
    </div>
  );
}
