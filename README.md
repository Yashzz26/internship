# ModelMeter

ModelMeter is an LLM workload cost checkup for engineers and founders. Describe one or more workloads to see today's estimated spend, cheaper model options, and the savings that might come from caching, batch processing, routing, or committed capacity.

## Run locally

```powershell
cd web
npm install
Copy-Item .env.example .env
npm run dev
```

The site runs at `http://127.0.0.1:5173`. Manual estimation works without external credentials. Optional AI intake needs `OPENAI_API_KEY` and `DATABASE_URL` in `web/.env`; the database is required to enforce the daily budget reservation. Saved share reports also need Postgres. Without a database, share links fall back to a URL fragment that stays in the link and can be copied, and workload inputs remain in browser local storage. Never commit `.env` or put secrets in the frontend.

Production build: `cd web; npm run build`. Automated tests: `cd web; npm test`.

## Current status

Day 3 adds optional Postgres-backed public report storage, crawler-readable report metadata, IP throttling for AI intake, and an atomic UTC daily budget reservation ($0.05 per request, maximum $5 reserved per day). The AI model is pinned and the reservation is based on its published price and request limits; review it when prices change. Reservations are not reconciled with provider invoices. The app does not yet have transactional email, lead capture, dynamic social images, or a public deployment. CI is configured in GitHub Actions.

The estimator uses explicit planning estimates, not quality guarantees. Google caching isn't currently estimated because its storage costs need a workload-specific TTL. See the source and assumptions in [`PRICING_SOURCES.md`](PRICING_SOURCES.md), [`MODEL_TIERS.md`](MODEL_TIERS.md), [`PROMPTS.md`](PROMPTS.md), and [`ARCHITECTURE.md`](ARCHITECTURE.md).

Prices were checked on 2026-12-17 and can change. The assignment requires five distinct commit days and three real customer conversations. This three-day sprint has commits dated Dec 16, 17, and 18 (three days); interviews and remaining submission evidence must be completed by the applicant. Notes must come from actual interviews, not invented quotes.

Planning and submission drafts: [`GTM.md`](GTM.md), [`UNIT_ECONOMICS.md`](UNIT_ECONOMICS.md), [`CUSTOMER_CONVERSATIONS.md`](CUSTOMER_CONVERSATIONS.md), [`LANDING_COPY.md`](LANDING_COPY.md), [`METRICS.md`](METRICS.md), and [`RETRO.md`](RETRO.md). Interview notes, actual time spent, applicant reflection, screenshots, and demo video are not fabricated or included yet.
