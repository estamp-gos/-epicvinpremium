import type { Metadata } from "next";
import CheckForm from "@/components/CheckForm";
export const metadata: Metadata = { title: "Pricing", description: "EpicvinPremium Premium vehicle history report — £55." };
const INCLUDED = ["Odometer readings and rollback check","Ownership history","Accident and damage records","Safety recalls","Photos from previous sales","Auction sales history","Technical data and specifications","Stolen vehicle check"];
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <h1>Pricing</h1>
        <p>One simple Premium report. No subscriptions, no hidden extras — check the history of a car before buying it.</p>
      </div></section>
      <section className="page-body"><div className="wrap two-col">
        <div className="price-card">
          <h2 style={{ margin: 0 }}>Premium</h2>
          <p className="price">£55</p>
          <p style={{ color: "#5b6b7c", margin: 0 }}>Full vehicle history report, by VIN or REG number.</p>
          <ul>{INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul>
          <a className="btn-primary btn-big" href="#order" style={{ marginTop: 0 }}>Check VIN - Check Your Car</a>
        </div>
        <div id="order">
          <h2 style={{ marginTop: 0 }}>Start your check</h2>
          <p style={{ color: "#5b6b7c" }}>Only the registered owner may request a vehicle history report.</p>
          <CheckForm />
        </div>
      </div></section>
    </>
  );
}
