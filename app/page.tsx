import Link from "next/link";
import CheckForm from "@/components/CheckForm";
import PhoneMockup from "@/components/PhoneMockup";
import { HistoryTabs, FaqAccordion, PricingBanner } from "@/components/HomeSections";
import { MAKES, REVIEWS } from "@/lib/data";

const STATS: [string, string][] = [
  ["VIN Check:", "By VIN & Plate"],
  ["Daily VIN Searches:", "45,000+"],
  ["VIN Checked On:", "70 Databases"],
  ["Full Vehicle History Report:", "Extensive History"],
];
const SUPPORT: [string, string][] = [
  ["98%", "Satisfaction rate"],
  ["10 minutes", "Avg. response time"],
  ["24/7", "Chat Availability"],
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="check">
        <div className="wrap hero-grid">
          <PhoneMockup />
          <div>
            <p className="eyebrow">Are you worried about buying a used car?</p>
            <h1>VIN Check Can Save You Thousands — Get a Full Vehicle History Report</h1>
            <CheckForm />
          </div>
        </div>
      </section>

      <section className="stats" aria-label="EpicvinPremium in numbers">
        <div className="wrap stats-grid">
          {STATS.map(([label, value]) => (
            <div className="stat" key={label}>
              <span className="stat-dot" aria-hidden="true" />
              <span><small>{label}</small><strong>{value}</strong></span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Skip the headache - run a 30-second VIN Lookup.</h2>
          <p className="section-sub">
            About 40 percent of used cars on the road carry documented accident damage, and nearly
            20 percent still sit under an open safety recall. One quick VIN check can flag those
            issues, catch odometer tampering, and expose any title washing long before your money
            leaves your pocket.
          </p>
          <Link className="btn-primary" href="/#check">Check VIN - Check Your Car</Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Always Check the History of a Car Before Buying It</h2>
          <p className="section-sub">Uncover comprehensive insights with an EpicvinPremium Vehicle History Report.</p>
          <HistoryTabs />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>What Customers Say About EpicvinPremium</h2>
          <p className="section-sub">
            EpicvinPremium through the eyes of our customers: diverse perspectives and genuine
            testimonials demonstrating the value of our services.
          </p>
          <div className="reviews-grid">
            {REVIEWS.map((r) => (
              <article className="review-card" key={r.name}>
                <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                <p>&ldquo;{r.text}&rdquo;</p>
                <strong>{r.name}</strong>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 26 }}><Link href="/reviews">Read more customer reviews →</Link></p>
        </div>
      </section>

      <section className="section support">
        <div className="wrap">
          <h2>Dedicated Customer Support: We&apos;re Here to Help</h2>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            Our support team is always ready to assist you. Simply drop us a message, and
            we&apos;ll promptly respond to ensure a seamless experience.
          </p>
          <div className="support-grid">
            {SUPPORT.map(([value, label]) => (
              <div className="support-stat" key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap"><PricingBanner /></div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>We Provide VIN Decoding for the Following Makes</h2>
          <p className="section-sub">Decode a VIN for cars, bikes and more from these manufacturers.</p>
          <div className="makes-grid">
            {MAKES.map(([letter, makes]) => (
              <div className="make-group" key={letter}>
                <h3>{letter}</h3>
                <ul>{makes.map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Frequently Asked Questions</h2>
          <FaqAccordion />
        </div>
      </section>

      <section className="section bottom-check">
        <div className="wrap bottom-grid">
          <div>
            <h2>Save Thousands</h2>
            <p className="lede">Learn everything there is to know about your next car.</p>
            <p className="lede">
              Only the registered owner may request a vehicle history report. Enter the VIN or
              REG number, your vehicle details and email to get started.
            </p>
          </div>
          <CheckForm />
        </div>
      </section>
    </>
  );
}
