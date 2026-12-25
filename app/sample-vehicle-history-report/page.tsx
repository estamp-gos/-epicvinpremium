import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Sample Vehicle History Report", description: "See what an EpicvinPremium Premium report contains." };
const ROWS: [string, string][] = [
  ["Odometer Check", "Locked in sample"],
  ["Ownership History", "Locked in sample"],
  ["Photos on Sale", "Locked in sample"],
  ["Damage Check", "Locked in sample"],
  ["Safety Recalls", "Locked in sample"],
  ["Auction Sales", "Locked in sample"],
  ["Technical Data", "Locked in sample"],
  ["Stolen VIN Check", "Locked in sample"],
];
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <h1>Sample Vehicle History Report</h1>
        <p>This is a clearly labelled sample showing the sections included in a Premium report. It contains no real vehicle data — your report is generated for your own VIN or REG number.</p>
      </div></section>
      <section className="page-body"><div className="wrap">
        <div className="draft-banner">SAMPLE ONLY — the rows below are locked placeholders, not records for any real vehicle.</div>
        <div className="sample-rows">
          <div className="sample-row"><strong>Vehicle</strong><span className="locked">SAMPLE ••••</span></div>
          <div className="sample-row"><strong>VIN / REG</strong><span className="locked">•••••••••••••••••</span></div>
          {ROWS.map(([label, value]) => (
            <div className="sample-row" key={label}><span>{label}</span><span className="locked">🔒 {value}</span></div>
          ))}
        </div>
        <p style={{ marginTop: 28 }}><Link className="btn-primary" href="/#check">Get the Full Premium Report — £55</Link></p>
      </div></section>
    </>
  );
}
