# EpicvinPremium

Next.js 15 (App Router, TypeScript) vehicle history report site for the UK,
with the established vehicle-report UI, branded
**EpicvinPremium**. Premium report: **£55**, check by VIN or REG number,
registered owners only.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run start
```

## Routes (11 pages + 2 API routes)

`/`, `/price`, `/vin-decoder`, `/license-plate-lookup`,
`/sample-vehicle-history-report`, `/about`, `/contact`, `/reviews`,
`/privacy`, `/terms-and-conditions`, `/refund-policy`,
plus `/api/order`, `/api/contact`, `robots.txt`, `sitemap.xml`.

## Environment variables (see `.env.example`)

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL once the domain is decided (metadata, sitemap, robots) |
| `NEXT_PUBLIC_CHECKOUT_URL` | Real checkout link; after a valid order form the customer is redirected here |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM` | SMTP account used to email order + contact notifications (nodemailer, env-only) |
| `ORDER_NOTIFY_EMAIL` | TODO: inbox that receives order/contact notifications — Sam to confirm (no support address is published on the site yet) |

## Intentionally NOT connected yet

- **Checkout / payment** — no checkout link is invented. Until
  `NEXT_PUBLIC_CHECKOUT_URL` is set, a valid form submission honestly tells
  the customer checkout is not connected, no payment is taken and no report
  is generated.
- **Email delivery** — order/contact notifications are only emailed when all
  SMTP env vars are set; otherwise the API validates and returns
  `emailed: false` and the UI says so.
- **Vehicle-data provider** — no live VIN/REG data source is connected; the
  sample report page is clearly labelled sample/locked rows only.
- **Domain** — not decided/attached; metadata falls back to localhost.
- **Legal text** — `/privacy`, `/terms-and-conditions` and `/refund-policy`
  carry visible DRAFT/TODO banners until Sam approves final wording.
- **Logo** — recreated as an SVG shield-check + EPICVINPREMIUM wordmark;
  needs Sam's approval.

## Next decisions for Sam

1. Domain name to buy/attach.
2. Checkout link (payment provider product for the £55 Premium report).
3. Order-notification / support email address + SMTP credentials (env vars).
4. Logo approval.
5. Approve legal text, then remove the draft banners.
6. Deploy go-ahead (repo push target: github.com/estamp-gos/-epicvinpremium, via dedicated deploy key).
