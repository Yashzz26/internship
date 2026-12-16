# ModelMeter

ModelMeter is an early LLM workload cost checkup for engineers and founders. Describe monthly request volume, input/output tokens, task type, and current model to see a transparent list-price baseline; estimates are calculated locally in your browser.

## Run locally

```powershell
cd web
npm install
npm run dev
```

Production build: `cd web; npm run build`.

No environment variables or API keys are needed for the Day 1 app. Workload inputs persist in local storage on the current browser/device and are not sent to a server.

## Current status

Day 1 includes a responsive workload form, multiple workload lines, browser persistence, a six-provider starter model catalog, source-linked list pricing, and deterministic monthly baseline calculations. Day 2 is planned for model recommendations, optimization levers, plain-English intake, and shareable results. Day 3 is planned for lead storage, transactional email, protection limits, CI, and deployment.

Prices were checked on 2026-12-16 and can change. See [`PRICING_SOURCES.md`](PRICING_SOURCES.md) and [`ARCHITECTURE.md`](ARCHITECTURE.md) for scope and limitations. The assignment asks for three real customer conversations; notes must be based on actual interviews, not invented quotes.
