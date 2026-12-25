import type { Metadata } from "next";
import CheckForm from "@/components/CheckForm";
export const metadata: Metadata = { title: "REG Lookup", description: "Check a UK vehicle by REG number with EpicvinPremium." };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <h1>REG Lookup</h1>
        <p>No VIN to hand? Run the same full vehicle history report using the UK registration (REG) number instead.</p>
      </div></section>
      <section className="page-body"><div className="wrap two-col">
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>What a REG check covers</h2>
          <ul>
            <li>Odometer readings and possible rollbacks</li>
            <li>Ownership history and previous use</li>
            <li>Accidents, damage and auction sales</li>
            <li>Safety recalls and stolen vehicle records</li>
            <li>Technical data and specifications</li>
          </ul>
          <p>To protect vehicle information and prevent fraud, only the registered owner may request a vehicle history report.</p>
        </div>
        <div><h2 style={{ marginTop: 0 }}>Check by REG Number</h2><CheckForm defaultMode="reg" /></div>
      </div></section>
    </>
  );
}
