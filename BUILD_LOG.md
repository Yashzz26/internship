# Three-day work log

## Day 1 — 2026-12-16
**Hours worked:** 4
**Shipped today:** Reviewed the assignment; initialized the local `internship application` repository; created the React/TypeScript app with a persisted multi-line workload form, starter model catalog, sourced pricing, and monthly cost baseline. Kept the assignment PDF outside Git.
**Learned:** DeepSeek's official API pricing currently lists two model families. Gemini 3.8 Flash has a listed price change effective 2027-01-01.
**Stuck on:** The repository initially had no `origin`; connected it after receiving the GitHub URL.
**Tomorrow:** Add task-aware model recommendations, sequential savings levers, plain-English intake with schema validation, and a shareable result URL.

## Day 2 — 2026-12-17
**Hours worked:** 4
**Shipped today:** Added the deterministic optimization engine; task-specific quality floors and top-three comparisons; cache, eligible batch, routing, and 20% committed-capacity estimates applied in order; a results page and share links with no PII; an optional server-side OpenAI intake endpoint with structured output, Zod validation, inferred-field labels, and manual fallback; cost-engine and intake-schema tests. Updated architecture, tier, prompt, pricing, and quick-start documentation.
**Learned:** Sequential savings calculations reconcile to current spend minus optimized spend; cache eligibility, real hit rate, and storage costs vary by provider. The current 90% cache-hit and easy-traffic routing shares are explicit planning assumptions.
**Stuck on:** The OpenAI intake needs an API key to return extracted workloads. The share link is browser-readable but does not yet provide crawler-readable Open Graph metadata; backend report storage is Day 3 work.
**Tomorrow:** Add persistent report storage, IP throttling, daily AI budget reservations, and CI; finish evidence and submission documents where truthful.

## Day 3 — 2026-12-18
**Hours worked:** 4
**Shipped today:** Added optional Postgres persistence for public workload reports, shareable report URLs with crawler-readable metadata, request throttling on AI intake, and an atomic UTC daily reservation cap ($0.05 per request, maximum $5 reserved/day). Added GitHub Actions checks for lint, production build/type checking, and tests. Migrated the optional structured intake to Gemini 4 Hydrogen, added consent-based one-time report email delivery, a production-mode Express static server, and desktop/results/mobile/demo-video evidence. Deployed on free Render and verified saved-report round trips.
**Learned:** A daily reservation cap requires persistent, atomic accounting across app instances; a process-local counter would reset and allow the limit to be bypassed. A reservation is a safety envelope, not the same as reconciling actual provider usage.
**Stuck on:** The user has not yet supplied a Gemini key or Resend key/verified sender, so those live integrations remain disabled. Render's free Postgres expires on 2027-01-17; export or upgrade before then to retain reports. Genuine customer interviews remain unfinished. The submission documents are drafts; the applicant's personal retrospective answers are still needed.
**Next:** Add the Gemini key (and optional Resend configuration) in Render when available, complete genuine customer conversations, and review report retention before the free database expires.
