import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { subscribers } from "@/db/schema";
import { subscriberSchema } from "@/lib/validation";

/**
 * Newsletter signup. Validates input, then stores it in the Supabase
 * `subscribers` table when the DB is configured; otherwise logs it (Phase 1
 * fallback) so the site works with no backend. Duplicate emails are treated
 * as success (idempotent signup).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = subscriberSchema.safeParse(body);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  const { email, phone, consent } = parsed.data;

  const db = getDb();
  if (db) {
    try {
      await db
        .insert(subscribers)
        .values({ email, phone: phone || null, consent })
        .onConflictDoNothing({ target: subscribers.email });
    } catch (err) {
      console.error("[newsletter] DB insert failed:", err);
      return NextResponse.json({ error: "Could not save right now." }, { status: 500 });
    }
  } else {
    console.log(`[newsletter] signup: ${email} (consent: true) at ${new Date().toISOString()}`);
  }

  return NextResponse.json({ ok: true });
}
