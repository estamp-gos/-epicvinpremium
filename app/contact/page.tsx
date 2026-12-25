"use client";
import { useState } from "react";

export default function Page() {
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSending(true); setNotice("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"), email: fd.get("email"),
          subject: fd.get("subject"), message: fd.get("message"),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setNotice(json.emailed
        ? "Thank you — your message has been sent. Our support team will reply by email."
        : "Thank you — your message passed validation. Email delivery is not connected yet, so it has not been sent; please try again once support email is switched on.");
      e.currentTarget.reset();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setSending(false); }
  }
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <h1>Contact Us</h1>
        <p>Dedicated customer support: drop us a message and we&apos;ll promptly respond to ensure a seamless experience.</p>
      </div></section>
      <section className="page-body"><div className="wrap">
        <form className="contact-form" onSubmit={onSubmit}>
          <label htmlFor="contact-name">Your Name:</label>
          <input id="contact-name" name="name" required autoComplete="name" />
          <label htmlFor="contact-email">Your Email:</label>
          <input id="contact-email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="contact-subject">Subject:</label>
          <select id="contact-subject" name="subject">
            <option>General enquiry</option><option>My report</option>
            <option>Payment question</option><option>Refund request</option><option>Other</option>
          </select>
          <label htmlFor="contact-message">Message:</label>
          <textarea id="contact-message" name="message" rows={6} required />
          <button className="btn-primary btn-big" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send Message"}
          </button>
          {notice && <p className="form-notice ok" role="status">{notice}</p>}
        </form>
      </div></section>
    </>
  );
}
