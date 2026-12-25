import type { Metadata } from "next";
import Link from "next/link";
import { REVIEWS } from "@/lib/data";
export const metadata: Metadata = { title: "Reviews", description: "What customers say about EpicvinPremium." };
export default function Page() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <h1>What Customers Say About EpicvinPremium</h1>
        <p>EpicvinPremium through the eyes of our customers: diverse perspectives and genuine testimonials demonstrating the value of our services.</p>
      </div></section>
      <section className="page-body"><div className="wrap">
        <div className="reviews-grid">
          {REVIEWS.map((r) => (
            <article className="review-card" key={r.name}>
              <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
              <p>&ldquo;{r.text}&rdquo;</p><strong>{r.name}</strong>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 30 }}><Link className="btn-primary" href="/#check">Check VIN - Check Your Car</Link></p>
      </div></section>
    </>
  );
}
