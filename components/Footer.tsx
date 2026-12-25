import Link from "next/link";
import Logo from "./Logo";

const COLS: [string, [string, string][]][] = [
  ["About EpicvinPremium", [["About Us", "/about"], ["Contact Us", "/contact"], ["Reviews", "/reviews"]]],
  ["Support", [["Refund Policy", "/refund-policy"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms-and-conditions"]]],
  ["Checks", [["VIN Decoder", "/vin-decoder"], ["REG Lookup", "/license-plate-lookup"], ["Sample Report", "/sample-vehicle-history-report"], ["Pricing", "/price"]]],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo compact />
          <p className="footer-note">
            Vehicle history reports for UK registered owners. Check the history of a
            car before buying it.
          </p>
        </div>
        {COLS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h3>{title}</h3>
            <ul>{links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} EpicvinPremium. All Rights Reserved. Use of this website constitutes acceptance of our{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>,{" "}
          <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/refund-policy">Refund Policy</Link>.</p>
      </div>
    </footer>
  );
}
