import type { Metadata } from "next";
export const metadata: Metadata = { title: "About Us" };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap"><h1>About Us</h1><p>EpicvinPremium helps UK vehicle owners check the history of a car before buying it — by VIN or REG number, in one Premium report.</p></div></section>
      <section className="page-body"><div className="wrap"><div className="prose">
          <h2 style={{ marginTop: 0 }}>What we do</h2>
          <p>Every day, buyers risk thousands on used cars with hidden accident damage, rolled-back odometers, open safety recalls or a stolen past. An EpicvinPremium Vehicle History Report brings odometer readings, previous owners, damages, accidents, recalls, photos and technical data together in one place.</p>
          <h2>Owner-only reports</h2>
          <p>To protect vehicle information and prevent fraud, only the registered owner may request a vehicle history report for their vehicle.</p>
          <h2>One simple price</h2>
          <p>Our Premium report is £55 — see the <a href="/price">pricing page</a> for everything it includes, or view a <a href="/sample-vehicle-history-report">sample report</a> first.</p>
        </div></div></section>
    </>
  );
}
