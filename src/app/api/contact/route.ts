import { NextResponse } from "next/server";
import type { ContactPayload } from "@/types/contact";
import { validateContact } from "@/lib/validators";

export async function POST(request: Request) {
  let payload: ContactPayload;
  try { payload = await request.json() as ContactPayload; } catch { return NextResponse.json({ message: "Invalid JSON body." }, { status: 400 }); }
  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) return NextResponse.json({ errors }, { status: 422 });
  return NextResponse.json({ message: "Message received." }, { status: 200 });
}
