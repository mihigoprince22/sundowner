import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * Drizzle client over the Supabase Postgres connection (DATABASE_URL).
 * Lazily created and cached. Returns null when DATABASE_URL is not set, so the
 * app degrades gracefully to Phase 1 static data (see src/lib/data.ts).
 */
declare global {
  // eslint-disable-next-line no-var
  var __sundownerSql: ReturnType<typeof postgres> | undefined;
}

type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

let cachedDb: DrizzleDb | null = null;

export function getDb(): DrizzleDb | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (cachedDb) return cachedDb;

  // Reuse a single postgres connection across hot reloads in dev.
  const client =
    global.__sundownerSql ?? postgres(url, { prepare: false, max: 5 });
  if (process.env.NODE_ENV !== "production") global.__sundownerSql = client;

  cachedDb = drizzle(client, { schema });
  return cachedDb;
}

export { schema };
