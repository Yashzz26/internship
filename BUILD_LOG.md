# Day 2 work log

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
**Tomorrow:** Add persistent lead/report storage, transactional email, per-IP throttling and the $5/day cap, CI, deployment, and remaining required submission files.
