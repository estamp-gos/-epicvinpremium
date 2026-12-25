"use client";
import { useId, useState } from "react";
import { CATEGORIES, REPORT_TYPE } from "@/lib/data";

type Mode = "vin" | "reg";
type Errors = Partial<Record<string, string>>;

export default function CheckForm({ defaultMode = "vin" }: { defaultMode?: Mode }) {
  const uid = useId().replace(/[:]/g, "");
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [notice, setNotice] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      mode,
      category: String(fd.get("category") || ""),
      reportType: String(fd.get("reportType") || ""),
      model: String(fd.get("model") || "").trim(),
      year: String(fd.get("year") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      identifier: String(fd.get("identifier") || "").trim().toUpperCase(),
      acknowledged: fd.get("acknowledged") === "on",
    };
    const errs: Errors = {};
    if (!CATEGORIES.includes(data.category)) errs.category = "Please select a vehicle category.";
    if (data.reportType !== REPORT_TYPE) errs.reportType = "Please select a report type.";
    if (!data.model) errs.model = "Please enter the vehicle model, e.g. BMW i8.";
    if (!/^\d{4}$/.test(data.year) || +data.year < 1900 || +data.year > new Date().getFullYear() + 1)
      errs.year = "Please enter a valid model year, e.g. 2018.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Please enter a valid email address.";
    if (mode === "vin") {
      if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(data.identifier.replace(/\s/g, "")))
        errs.identifier = "A VIN is exactly 17 characters (letters I, O and Q are not used).";
    } else if (!/^[A-Z0-9]{2,8}$/.test(data.identifier.replace(/\s/g, ""))) {
      errs.identifier = "Please enter a valid REG number, e.g. AB12 CDE.";
    }
    if (!data.acknowledged) errs.acknowledged = "Please tick the acknowledgement to continue.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending"); setNotice("");
    try {
      const res = await fetch("/api/order", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please check the form and try again.");
      const checkout = process.env.NEXT_PUBLIC_CHECKOUT_URL;
      if (checkout) { window.location.href = checkout; return; }
      setStatus("done");
      setNotice("Thank you — your details passed validation. Checkout is not connected yet, so no payment has been taken and no report has been generated. We will switch this on once the payment link is ready.");
    } catch (err) {
      setStatus("idle");
      setNotice(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const err = (k: string) => errors[k] ? <p className="field-error" id={`${uid}-${k}-err`} role="alert">{errors[k]}</p> : null;
  const describedBy = (k: string) => errors[k] ? `${uid}-${k}-err` : undefined;

  return (
    <form className="check-form" onSubmit={onSubmit} noValidate>
      <div className="mode-tabs" role="tablist" aria-label="Check by VIN or REG number">
        <button type="button" role="tab" aria-selected={mode === "vin"}
          className={mode === "vin" ? "active" : ""} onClick={() => setMode("vin")}>by VIN</button>
        <button type="button" role="tab" aria-selected={mode === "reg"}
          className={mode === "reg" ? "active" : ""} onClick={() => setMode("reg")}>by REG Number</button>
      </div>
      <p className="mode-subline">{mode === "vin" ? "VIN check - find any vehicle by VIN" : "VIN check - find any vehicle by REG"}</p>

      <label htmlFor={`${uid}-category`}>Select Vehicle Category:</label>
      <select id={`${uid}-category`} name="category" defaultValue="Car" aria-describedby={describedBy("category")}>
        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>{err("category")}

      <label htmlFor={`${uid}-report`}>Select Report Type:</label>
      <select id={`${uid}-report`} name="reportType" defaultValue={REPORT_TYPE} aria-describedby={describedBy("reportType")}>
        <option value={REPORT_TYPE}>{REPORT_TYPE}</option>
      </select>{err("reportType")}

      <label htmlFor={`${uid}-model`}>Vehicle Model:</label>
      <input id={`${uid}-model`} name="model" type="text" placeholder="e.g. BMW i8" autoComplete="off" aria-describedby={describedBy("model")} />{err("model")}

      <label htmlFor={`${uid}-year`}>Model Year:</label>
      <input id={`${uid}-year`} name="year" type="text" inputMode="numeric" placeholder="e.g. 2018" autoComplete="off" aria-describedby={describedBy("year")} />{err("year")}

      <label htmlFor={`${uid}-email`}>Enter Your Email:</label>
      <input id={`${uid}-email`} name="email" type="email" placeholder="Enter your email" autoComplete="email" aria-describedby={describedBy("email")} />{err("email")}

      <label htmlFor={`${uid}-identifier`}>{mode === "vin" ? "Enter VIN Number:" : "Enter REG Number:"}</label>
      <input id={`${uid}-identifier`} name="identifier" type="text" autoComplete="off"
        placeholder={mode === "vin" ? "Enter VIN Number (17 characters)" : "e.g. AB12 CDE"}
        maxLength={mode === "vin" ? 17 : 9} aria-describedby={describedBy("identifier")} />{err("identifier")}

      <label className="ack" htmlFor={`${uid}-ack`}>
        <input id={`${uid}-ack`} name="acknowledged" type="checkbox" aria-describedby={describedBy("acknowledged")} />
        <span>I understand this report is non-refundable once generated, and I am the registered owner of this vehicle.</span>
      </label>{err("acknowledged")}

      <button className="btn-primary btn-big" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Checking…" : mode === "vin" ? "Check VIN" : "Check Plate"}
      </button>
      {notice && <p className={status === "done" ? "form-notice ok" : "form-notice"} role="status">{notice}</p>}
    </form>
  );
}
