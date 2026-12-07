import { NextResponse } from "next/server";

const ALLOWED_ROLES = new Set([
  "player",
  "pitch_owner",
  "tournament_organizer",
  "academy_coach",
  "parent",
  "merchant",
]);

interface WaitlistPayload {
  role?: unknown;
  name?: unknown;
  contact?: unknown;
  city?: unknown;
  notes?: unknown;
}

export async function POST(request: Request) {
  let body: WaitlistPayload;
  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json(
      { error: "INVALID_JSON", message: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const role = typeof body.role === "string" ? body.role : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const city = typeof body.city === "string" ? body.city.trim() : "";
  const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 500) : "";

  if (!ALLOWED_ROLES.has(role) || name.length < 2 || contact.length < 4 || city.length < 2) {
    return NextResponse.json(
      {
        error: "VALIDATION_ERROR",
        message: "Please provide a valid role, name, contact, and city.",
      },
      { status: 400 },
    );
  }

  // Note: Connect to a database, CRM, or email webhook before production launch.
  return NextResponse.json(
    {
      ok: true,
      receivedAt: new Date().toISOString(),
      entry: { role, name, city, hasNotes: notes.length > 0 },
    },
    { status: 201 },
  );
}
