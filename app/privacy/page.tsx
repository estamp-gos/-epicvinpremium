import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>Privacy Policy</h1><p>How EpicvinPremium handles the information you give us when you request a vehicle history report.</p></div></section>
      <section className="page-body"><div className="wrap"><div className="draft-banner">DRAFT — TODO: this legal text has not been approved for the EpicvinPremium brand yet. Do not rely on it until Sam approves the final wording.</div>
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Information we collect</h2>
          <p>When you request a report we collect the vehicle category, model, model year, your email address and the VIN or REG number you enter, plus your acknowledgement that you are the registered owner.</p>
          <h2>How we use it</h2>
          <p>We use this information to process your order, generate and deliver your report, and respond to support messages. We do not sell your personal information.</p>
          <h2>Cookies</h2>
          <p>We use cookies to remember preferences such as dismissing the cookie notice. You can clear cookies in your browser settings at any time.</p>
          <h2>Your rights</h2>
          <p>You may ask us to access, correct or delete the personal information we hold about you via the <a href="/contact">contact page</a>.</p>
        </div></div></section>
    </>
  );
}
