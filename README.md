# ModelMeter

ModelMeter is an LLM workload cost checkup for engineers and founders. Describe one or more workloads to see today's estimated spend, cheaper model options, and the savings that might come from caching, batch processing, routing, or committed capacity.

## Run locally

```powershell
cd web
npm install
Copy-Item .env.example .env
npm run dev
```

The site runs at `http://127.0.0.1:5173`. The optional plain-English intake needs `OPENAI_API_KEY` in `web/.env`; without it the manual form and calculator still work. The key is read only by the local server and is never sent to the browser. No account is needed. Workload inputs are kept in browser local storage; a generated share URL contains only the public workload fields.

Production build: `cd web; npm run build`. Automated tests: `cd web; npm test`.

## Current status

The Day 2 version adds a deterministic recommendation/savings engine, task quality floors, top-three price comparisons, sequential savings levers, structured AI intake with schema validation and manual fallback, and URL-encoded share reports. The quality floors and 90% cache-hit assumption are planning estimates, not guarantees. Google caching isn't currently estimated because its storage costs need a workload-specific TTL.

Prices were checked on 2026-12-17 and can change. See [`PRICING_SOURCES.md`](PRICING_SOURCES.md), [`MODEL_TIERS.md`](MODEL_TIERS.md), [`PROMPTS.md`](PROMPTS.md), and [`ARCHITECTURE.md`](ARCHITECTURE.md) for sources, assumptions, and limits. The assignment requires three real customer conversations; notes must come from actual interviews, not invented quotes.
