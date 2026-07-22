import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { menuCategories, menuItems } from "@/db/schema";
import { DbNotice } from "@/components/admin/DbNotice";
import { MenuAdminRow } from "@/components/admin/MenuAdminRow";

export default async function AdminMenuPage() {
  const db = getDb();
  if (!db) return <DbNotice />;

  const [cats, items] = await Promise.all([
    db.select().from(menuCategories).orderBy(asc(menuCategories.sortOrder)),
    db.select().from(menuItems).orderBy(asc(menuItems.sortOrder)),
  ]);

  const unavailableCount = items.filter((i) => !i.isAvailable).length;

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Menu</h1>
      <p className="mt-1 text-smoke">
        Toggle stock and edit prices — changes go live on the site immediately.
        {unavailableCount > 0 && (
          <span className="ml-1 text-terra">
            {unavailableCount} item{unavailableCount === 1 ? "" : "s"} out of stock.
          </span>
        )}
      </p>

      <div className="mt-6 space-y-6">
        {cats.map((cat) => {
          const catItems = items.filter((i) => i.categoryId === cat.id);
          if (catItems.length === 0) return null;
          return (
            <section key={cat.id} className="rounded-2xl border border-line bg-char p-5">
              <h2 className="font-display text-lg font-semibold text-gold">{cat.name}</h2>
              <div className="mt-2 divide-y divide-line/60">
                {catItems.map((item) => (
                  <MenuAdminRow
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    priceRwf={item.priceRwf}
                    isAvailable={item.isAvailable}
                    hasVariants={!!item.variants && item.variants.length > 0}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
