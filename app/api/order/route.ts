import { NextResponse } from "next/server";
import { CATEGORIES, REPORT_TYPE } from "@/lib/data";
import { sendNotification } from "@/lib/mail";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const mode = body.mode === "reg" ? "reg" : "vin";
  const category = String(body.category || "");
  const reportType = String(body.reportType || "");
  const model = String(body.model || "").trim();
  const year = String(body.year || "").trim();
  const email = String(body.email || "").trim();
  const identifier = String(body.identifier || "").trim().toUpperCase().replace(/\s/g, "");
  const acknowledged = body.acknowledged === true;

  const errors: string[] = [];
  if (!CATEGORIES.includes(category)) errors.push("Select a vehicle category.");
  if (reportType !== REPORT_TYPE) errors.push("Select a report type.");
  if (!model) errors.push("Enter the vehicle model.");
  if (!/^\d{4}$/.test(year) || +year < 1900 || +year > new Date().getFullYear() + 1) errors.push("Enter a valid model year.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email address.");
  if (mode === "vin" && !/^[A-HJ-NPR-Z0-9]{17}$/.test(identifier)) errors.push("A VIN is exactly 17 characters.");
  if (mode === "reg" && !/^[A-Z0-9]{2,8}$/.test(identifier)) errors.push("Enter a valid REG number.");
  if (!acknowledged) errors.push("Please tick the acknowledgement.");
  if (errors.length) return NextResponse.json({ error: errors.join(" ") }, { status: 422 });

  let emailed = false;
  try {
    emailed = await sendNotification(
      `New EpicvinPremium order (${mode.toUpperCase()}: ${identifier})`,
      [
        `Mode: ${mode}`, `Category: ${category}`, `Report: ${reportType}`,
        `Model: ${model}`, `Year: ${year}`, `Email: ${email}`,
        `${mode === "vin" ? "VIN" : "REG"}: ${identifier}`,
        "Acknowledged non-refundable once generated + registered owner: yes",
      ].join("\n"),
    );
  } catch {
    return NextResponse.json({ error: "We could not record your order right now. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, emailed, checkoutConfigured: Boolean(process.env.NEXT_PUBLIC_CHECKOUT_URL) });
}
