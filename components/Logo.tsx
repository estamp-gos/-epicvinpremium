import Link from "next/link";

export function ShieldMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M32 3 56 12v20c0 15-10 24-24 29C18 56 8 47 8 32V12Z" fill="#0084ff" />
      <path d="M32 3 56 12v9L32 12 8 21v-9Z" fill="#ffc400" />
      <path d="m21 33 8 8 15-17" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="EpicvinPremium home">
      <ShieldMark size={compact ? 34 : 46} />
      <span className="logo-text">
        <span className="logo-name">EPICVIN<span className="logo-blue">PREMIUM</span></span>
        <span className="logo-tag">VEHICLE HISTORY REPORTS UK</span>
      </span>
    </Link>
  );
}
