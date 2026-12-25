import { ShieldMark } from "./Logo";

const ROWS: [string, string, "warn" | "ok"][] = [
  ["Odometer", "1 problem found", "warn"],
  ["Safety Recalls", "3 records found", "warn"],
  ["Accidents", "2 problems found", "warn"],
  ["Mileage", "44,915 mi last odometer reading", "ok"],
  ["Auction Sales", "2 sales found", "ok"],
  ["Owners", "TWO+ Owners", "ok"],
];

/** HTML/CSS phone + SVG car visual (no baked-in old branding). Sample UI only. */
export default function PhoneMockup() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg className="hero-car" viewBox="0 0 560 300" role="img" aria-label="White car illustration">
        <ellipse cx="300" cy="264" rx="245" ry="16" fill="#cfe4fb" />
        <path d="M52 222c-4-26 8-42 38-50l58-14c24-40 58-60 112-62h58c48 2 84 24 112 54l62 16c28 8 40 24 38 46l-2 12c-1 9-8 13-19 13h-30a60 60 0 0 0-116 0H198a60 60 0 0 0-116 0H68c-10 0-15-5-16-15Z" fill="#ffffff" stroke="#aebfd2" strokeWidth="3"/>
        <path d="M162 154c20-34 50-50 96-52h12v52ZM284 102h34c38 2 66 20 90 52H284Z" fill="#22303f"/>
        <path d="M150 168h300" stroke="#d7e3ef" strokeWidth="4" strokeLinecap="round"/>
        <path d="M272 168v62M404 168c4 22 4 44 0 64" stroke="#d7e3ef" strokeWidth="3" fill="none"/>
        <path d="M238 184h34M360 184h34" stroke="#9fb6ca" strokeWidth="5" strokeLinecap="round"/>
        <path d="M446 186l62 12c8 2 12 8 11 16l-66-4Z" fill="#dcebf8" stroke="#9fb6ca" strokeWidth="2"/>
        <path d="M452 216h66l-3 18h-58Z" fill="#22303f"/>
        <path d="M66 196l34-8 2 14-36 6Z" fill="#f3d9d9" stroke="#c9a9a9" strokeWidth="2"/>
        <circle cx="140" cy="237" r="44" fill="#1b2430"/><circle cx="140" cy="237" r="24" fill="#e8eef4"/>
        <path d="M140 216v42M119 237h42M125 222l30 30M155 222l-30 30" stroke="#5b6b7c" strokeWidth="5"/>
        <circle cx="421" cy="237" r="44" fill="#1b2430"/><circle cx="421" cy="237" r="24" fill="#e8eef4"/>
        <path d="M421 216v42M400 237h42M406 222l30 30M436 222l-30 30" stroke="#5b6b7c" strokeWidth="5"/>
      </svg>
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-head">
          <ShieldMark size={26} />
          <span><strong>EPICVIN<span className="logo-blue">PREMIUM</span></strong><small>VEHICLE HISTORY REPORTS UK</small></span>
        </div>
        <p className="phone-car-name">Sample Vehicle Report</p>
        <p className="phone-vin">VIN ••••••••••••••••</p>
        <div className="phone-photo">
          <svg viewBox="0 0 200 90"><rect width="200" height="90" fill="#dbe9f6"/><path d="M18 66c-2-12 4-18 18-22l16-4c8-13 20-20 38-20h24c16 0 28 8 38 18l16 5c11 3 16 9 15 17l-1 6h-12a20 20 0 0 0-38 0H74a20 20 0 0 0-38 0H22Z" fill="#fff" stroke="#a9bfd4" strokeWidth="2"/><path d="M58 40c6-10 16-15 30-15h4v15ZM98 25h16c12 0 22 6 30 15H98Z" fill="#22303f"/><circle cx="56" cy="66" r="14" fill="#1b2430"/><circle cx="56" cy="66" r="7" fill="#e8eef4"/><circle cx="150" cy="66" r="14" fill="#1b2430"/><circle cx="150" cy="66" r="7" fill="#e8eef4"/></svg>
          <span className="phone-warn">!</span>
        </div>
        <ul className="phone-rows">
          {ROWS.map(([label, detail, kind]) => (
            <li key={label}>
              <span className="phone-row-label">{label}</span>
              <span className={kind === "warn" ? "phone-row-warn" : "phone-row-ok"}>{detail}</span>
              <span className={`phone-badge ${kind}`}>{kind === "warn" ? "!" : "✓"}</span>
            </li>
          ))}
        </ul>
        <p className="phone-sample">Sample report preview</p>
      </div>
    </div>
  );
}
