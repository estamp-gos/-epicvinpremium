import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/mail";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "General enquiry").trim();
  const message = String(body.message || "").trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
    return NextResponse.json({ error: "Please enter your name, a valid email and a message." }, { status: 422 });
  }
  let emailed = false;
  try {
    emailed = await sendNotification(
      `EpicvinPremium contact: ${subject}`,
      `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    );
  } catch {
    return NextResponse.json({ error: "We could not send your message right now. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, emailed });
}
