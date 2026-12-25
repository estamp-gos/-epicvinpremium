import type { Metadata } from "next";
export const metadata: Metadata = { title: "Refund Policy" };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Refund Policy</h1><p>When refunds are and are not available for EpicvinPremium reports.</p></div></section>
      <section className="page-body"><div className="wrap"><div className="draft-banner">DRAFT — TODO: this legal text has not been approved for the EpicvinPremium brand yet. Do not rely on it until Sam approves the final wording.</div>
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Non-refundable once generated</h2>
          <p>Each Premium report (£55) is generated specifically for the VIN or REG number you enter, so reports are non-refundable once generated.</p>
          <h2>When we will help</h2>
          <ul>
            <li>You paid but never received your report.</li>
            <li>The report was generated for different vehicle details than the ones you entered due to our error.</li>
            <li>You were charged twice for the same report.</li>
          </ul>
          <p>Contact us via the <a href="/contact">contact page</a> with your order email and vehicle details and our support team will review your purchase.</p>
        </div></div></section>
    </>
  );
}
