import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms & Conditions" };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Terms & Conditions</h1><p>The terms that apply when you use EpicvinPremium and order a vehicle history report.</p></div></section>
      <section className="page-body"><div className="wrap"><div className="draft-banner">DRAFT — TODO: this legal text has not been approved for the EpicvinPremium brand yet. Do not rely on it until Sam approves the final wording.</div>
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>The service</h2>
          <p>EpicvinPremium provides vehicle history reports by VIN or REG number. The Premium report is £55. Report contents depend on the records available for the specific vehicle.</p>
          <h2>Registered owners only</h2>
          <p>To protect vehicle information and prevent fraud, only the registered owner may request a vehicle history report for their vehicle. By ordering you confirm you are the registered owner.</p>
          <h2>Accuracy</h2>
          <p>Reports compile records from third-party databases. We work to keep them accurate and complete, but we cannot guarantee every record for every vehicle exists or is error-free.</p>
          <h2>Non-refundable once generated</h2>
          <p>Because a report is generated specifically for your vehicle, it is non-refundable once generated. See the <a href="/refund-policy">refund policy</a> for the exceptions.</p>
        </div></div></section>
    </>
  );
}
