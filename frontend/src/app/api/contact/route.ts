import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, message, company } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (company != null && typeof company !== "string") {
    return NextResponse.json({ error: "Invalid company field" }, { status: 400 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
