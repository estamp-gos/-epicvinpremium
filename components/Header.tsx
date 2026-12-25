"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const NAV = [
  ["Home", "/"], ["Pricing", "/price"], ["VIN Decoder", "/vin-decoder"],
  ["REG Lookup", "/license-plate-lookup"], ["Sample Report", "/sample-vehicle-history-report"],
  ["Reviews", "/reviews"], ["Contact", "/contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-top wrap">
        <Logo />
        <p className="header-notice">
          To protect vehicle information and prevent fraud, only the registered owner
          may request a vehicle history report.
        </p>
        <div className="header-lang" aria-label="Language: English (UK)">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/uk.png" alt="" width={32} height={22} className="uk-flag" />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
          </svg>
          <span>EN</span>
          <button className="menu-btn" aria-expanded={open} aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <nav id="main-nav" className={`main-nav wrap${open ? " open" : ""}`} aria-label="Main">
        {NAV.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
