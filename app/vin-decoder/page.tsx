import type { Metadata } from "next";
import CheckForm from "@/components/CheckForm";
import { MAKES } from "@/lib/data";
export const metadata: Metadata = { title: "VIN Decoder", description: "Decode a 17-character VIN with EpicvinPremium." };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <h1>VIN Decoder</h1>
        <p>The VIN — Vehicle Identification Number — is a unique 17-character code that outlines a vehicle&apos;s make, model, year, country of origin and more. Enter yours to start a full history check.</p>
      </div></section>
      <section className="page-body"><div className="wrap two-col">
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Where to find the VIN</h2>
          <ul>
            <li>On the driver&apos;s side dashboard near the windshield</li>
            <li>Inside the driver&apos;s side door near the latch</li>
            <li>On the owner&apos;s insurance card or other documents</li>
            <li>On the vehicle title and service records</li>
          </ul>
          <h2>Makes we decode</h2>
          <div className="makes-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            {MAKES.map(([letter, makes]) => (
              <div className="make-group" key={letter}><h3>{letter}</h3>
                <ul>{makes.map((m) => <li key={m}>{m}</li>)}</ul></div>
            ))}
          </div>
        </div>
        <div><h2 style={{ marginTop: 0 }}>Decode &amp; check a VIN</h2><CheckForm defaultMode="vin" /></div>
      </div></section>
    </>
  );
}
