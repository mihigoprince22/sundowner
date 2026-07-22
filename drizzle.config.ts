import { defineConfig } from "drizzle-kit";

/**
 * Drizzle Kit config. Uses DATABASE_URL (the Supabase Postgres connection
 * string — use the pooled "Session"/"Transaction" URI from the Supabase
 * dashboard, or the direct connection for migrations).
 *
 *   npm run db:generate   # create SQL migration from schema.ts
 *   npm run db:migrate    # apply migrations to the database
 *   npm run db:push       # push schema directly (dev convenience)
 */
export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
  verbose: true,
  strict: true,
});
