"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(localStorage.getItem("epicvinpremium-cookies") !== "dismissed"); }, []);
  if (!show) return null;
  const dismiss = () => { localStorage.setItem("epicvinpremium-cookies", "dismissed"); setShow(false); };
  return (
    <div className="cookie-banner" role="region" aria-label="Cookie notice">
      <p><strong>We use cookies</strong>. If you continue to browse it means you agree to the use of
        cookies. Learn more and change <Link href="/privacy">cookie settings</Link>.</p>
      <button onClick={dismiss} aria-label="Dismiss cookie notice">×</button>
    </div>
  );
}
