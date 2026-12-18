# Three-day work log

## Day 1 — 2026-12-16
**Hours worked:** [enter actual hours spent on Day 1]
**Shipped today:** Reviewed the assignment; initialized the local `internship application` repository; created the React/TypeScript app with a persisted multi-line workload form, starter model catalog, sourced pricing, and monthly cost baseline. Kept the assignment PDF outside Git.
**Learned:** DeepSeek's official API pricing currently lists two model families. Gemini 3.8 Flash has a listed price change effective 2027-01-01.
**Stuck on:** The repository initially had no `origin`; connected it after receiving the GitHub URL.
**Tomorrow:** Add task-aware model recommendations, sequential savings levers, plain-English intake with schema validation, and a shareable result URL.

## Day 2 — 2026-12-17
**Hours worked:** [enter actual hours spent on Day 2]
**Shipped today:** Added the deterministic optimization engine; task-specific quality floors and top-three comparisons; cache, eligible batch, routing, and 20% committed-capacity estimates applied in order; a results page and share links with no PII; an optional server-side OpenAI intake endpoint with structured output, Zod validation, inferred-field labels, and manual fallback; cost-engine and intake-schema tests. Updated architecture, tier, prompt, pricing, and quick-start documentation.
**Learned:** Sequential savings calculations reconcile to current spend minus optimized spend; cache eligibility, real hit rate, and storage costs vary by provider. The current 90% cache-hit and easy-traffic routing shares are explicit planning assumptions.
**Stuck on:** The OpenAI intake needs an API key to return extracted workloads. The share link is browser-readable but does not yet provide crawler-readable Open Graph metadata; backend report storage is Day 3 work.
**Tomorrow:** Add persistent report storage, IP throttling, daily AI budget reservations, and CI; finish evidence and submission documents where truthful.

## Day 3 — 2026-12-18
**Hours worked:** [enter actual hours spent on Day 3]
**Shipped today:** Added optional Postgres persistence for public workload reports, shareable report URLs with crawler-readable metadata, request throttling on AI intake, and an atomic UTC daily reservation cap (default $0.05 per request, maximum $5 reserved/day). Added GitHub Actions checks for lint, production build/type checking, and tests. Updated setup and status documentation.
**Learned:** A daily reservation cap requires persistent, atomic accounting across app instances; a process-local counter would reset and allow the limit to be bypassed. A reservation is a safety envelope, not the same as reconciling actual provider usage.
**Stuck on:** No database, OpenAI, email, or deployment credentials were configured, so saved reports and AI intake could not be exercised against a live service. Email capture/delivery, deployment, customer interviews, and required screenshot/video evidence remain unfinished. The submission planning documents are drafts; actual hours and personal retrospective answers still need the applicant.
**Next:** [Only if the schedule is extended: configure a database and provider credentials, run an end-to-end saved-report check, complete genuine customer conversations, and capture real product evidence.]
