# ModelMeter

ModelMeter is an LLM workload cost checkup for engineers and founders. Describe one or more workloads to see today's estimated spend, cheaper model options, and the savings that might come from caching, batch processing, routing, or committed capacity.

## Run locally

```powershell
cd web
npm install
Copy-Item .env.example .env
npm run dev
```

The site runs at `http://127.0.0.1:5173`. Manual estimation works without external credentials. Optional AI intake needs `GEMINI_API_KEY` and `DATABASE_URL` in `web/.env`; the database is required to enforce the daily budget reservation. Saved share reports also need Postgres. Without a database, share links fall back to a URL fragment that stays in the link and can be copied, and workload inputs remain in browser local storage. Never commit `.env` or put secrets in the frontend.

`render.yaml` defines a free Render web service plus Postgres in Singapore. Render's free web service sleeps after 15 minutes idle and may take about a minute to wake. The free Postgres database expires after 30 days; export or upgrade before then if you want to retain saved reports. The Gemini and Resend keys are intentionally not defined in the Blueprint; add `GEMINI_API_KEY`, `RESEND_API_KEY`, and `RESEND_FROM_EMAIL` privately in the Render Dashboard when configured. Resend requires a verified sender address/domain. The free Gemini tier may use submitted content to improve Google's products; do not send sensitive workload details.

## Demo evidence

The screenshots and short screen recording below were captured from the running production-mode app with a sample workload. They show sample estimates, not customer results.

![Desktop app](docs/evidence/modelmeter-desktop.png)

- [Results screenshot](docs/evidence/modelmeter-results.png)
- [Mobile screenshot](docs/evidence/modelmeter-mobile.png)
- [Demo video](docs/evidence/modelmeter-demo.webm)

Production build: `cd web; npm run build`. Automated tests: `cd web; npm test`.

## Current status

**Live demo:** [https://modelmeter-checkup-jzdj.onrender.com](https://modelmeter-checkup-jzdj.onrender.com). The Render health endpoint and saved-report round trip were verified. AI intake remains disabled until `GEMINI_API_KEY` is added privately in the Render Dashboard.

Day 3 adds optional Postgres-backed public report storage, crawler-readable report metadata, IP throttling for AI intake, and an atomic UTC daily budget reservation ($0.05 per request, maximum $5 reserved per day). AI intake uses Gemini 4 Hydrogen; the key is read only by the server. The fixed reservation is based on current published pricing and output limits; review it when prices change. Reservations are not reconciled with provider invoices. An optional one-time report email is implemented with explicit consent; it needs a Resend API key and verified sender address and sends no marketing. The app does not yet generate dynamic social images. CI is configured in GitHub Actions.

The estimator uses explicit planning estimates, not quality guarantees. Google caching isn't currently estimated because its storage costs need a workload-specific TTL. See the source and assumptions in [`PRICING_SOURCES.md`](PRICING_SOURCES.md), [`MODEL_TIERS.md`](MODEL_TIERS.md), [`PROMPTS.md`](PROMPTS.md), and [`ARCHITECTURE.md`](ARCHITECTURE.md).

Prices were checked on 2026-12-17 and can change. The assignment requires five distinct commit days and three real customer conversations. This three-day sprint has commits dated Dec 16, 17, and 18 (three days); interviews and remaining submission evidence must be completed by the applicant. Notes must come from actual interviews, not invented quotes.

Planning and submission drafts: [`GTM.md`](GTM.md), [`UNIT_ECONOMICS.md`](UNIT_ECONOMICS.md), [`CUSTOMER_CONVERSATIONS.md`](CUSTOMER_CONVERSATIONS.md), [`LANDING_COPY.md`](LANDING_COPY.md), [`METRICS.md`](METRICS.md), and [`RETRO.md`](RETRO.md). Interview notes, actual time spent, applicant reflection, screenshots, and demo video are not fabricated or included yet.
