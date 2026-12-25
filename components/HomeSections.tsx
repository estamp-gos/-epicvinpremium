"use client";
import Link from "next/link";
import { useState } from "react";
import { CHECKS, FAQS } from "@/lib/data";

export function HistoryTabs() {
  const [active, setActive] = useState(0);
  const check = CHECKS[active];
  return (
    <div>
      <div className="history-tabs" role="tablist" aria-label="Vehicle history checks">
        {CHECKS.map((c, i) => (
          <button key={c.tab} role="tab" aria-selected={active === i}
            className={active === i ? "active" : ""} onClick={() => setActive(i)}>{c.tab}</button>
        ))}
      </div>
      <div className="history-panel" role="tabpanel">
        <h3>{check.title}</h3>
        <p>{check.body}</p>
        <Link className="btn-primary" href="/#check">Check VIN - Check Your Car</Link>
      </div>
      <div className="history-cards">
        {CHECKS.map((c, i) => (
          <button key={c.tab} className={`history-card${active === i ? " active" : ""}`} onClick={() => setActive(i)}>
            <span className="history-card-icon" aria-hidden="true">✓</span>
            <strong>{c.tab}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {FAQS.map((f, i) => (
        <div className="faq-item" key={f.q}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span><span aria-hidden="true">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function PricingBanner() {
  const [vin, setVin] = useState("");
  return (
    <div className="pricing-banner">
      <h2>Starting from <span>£55</span> for a vehicle history report</h2>
      <p>Verify the VIN number and gain valuable insights before buying a used car.
        Get started today for peace of mind and confidence in your investment.</p>
      <form className="banner-form" onSubmit={(e) => {
        e.preventDefault();
        document.getElementById("check")?.scrollIntoView({ behavior: "smooth" });
      }}>
        <label className="sr-only" htmlFor="banner-vin">Enter your VIN number</label>
        <input id="banner-vin" value={vin} onChange={(e) => setVin(e.target.value.toUpperCase())}
          placeholder="Enter your VIN number" maxLength={17} autoComplete="off" />
        <button className="btn-dark" type="submit">Check VIN - Check Your Car</button>
      </form>
    </div>
  );
}
