import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter signup — Phase 1 stub.
 * Validates input and logs the signup so the site is fully deployable with
 * no backend. Phase 2 replaces the TODO block with an insert into the
 * Supabase `subscribers` table (email, phone, consent, createdAt).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { email, consent } = (body ?? {}) as { email?: unknown; consent?: unknown };

  if (typeof email !== "string" || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (consent !== true) {
    return NextResponse.json({ error: "Consent is required." }, { status: 400 });
  }

  // TODO(Phase 2): persist to Supabase `subscribers` table instead of logging.
  console.log(`[newsletter] signup: ${email} (consent: true) at ${new Date().toISOString()}`);

  return NextResponse.json({ ok: true });
}
