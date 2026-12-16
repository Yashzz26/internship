# LLM Cost Optimizer - 3-session plan

## Assignment constraints to preserve

The brief describes a six-day take-home and asks for commits on at least five distinct calendar days within that window, a build-log entry for each of six days, and three real customer conversations. A three-calendar-day sprint cannot meet the commit-day requirement. Do not backdate commits, pad the build log, or invent interviews. If this remains a three-day calendar sprint, report the real number of distinct commit days and accept that it misses the stated threshold. Alternatively, spread these three work sessions across at least five calendar days, if the deadline allows.

The assignment PDF is intentionally kept outside this repository.

## Work session 1 - product foundation and reliable cost math

- Inspect the local environment and choose a TypeScript frontend/server stack that supports dynamic report URLs, server-side LLM calls, and a real data store; record the choice and rationale in `ARCHITECTURE.md`.
- Define the app name, target user, landing page, workload data model, accessible multi-line manual form, and local form persistence.
- Build deterministic pricing/model catalog data for the required providers, tracing prices to official sources in `PRICING_SOURCES.md`; document quality tiers and sources in `MODEL_TIERS.md`.
- Implement and test baseline per-line cost calculations and lever ordering without double counting.
- Create the first truthful `BUILD_LOG.md` entry for the actual date and work performed.

## Work session 2 - intake, recommendations, and shareable results

- Add plain-English intake through a server endpoint with a bounded prompt, schema validation, inferred-field indicators, editable review, and manual fallback. Keep all prompts in `PROMPTS.md`; ensure the app remains useful without an LLM key.
- Complete deterministic downgrade, caching, batch, routing, and committed-capacity scenarios with transparent assumptions and defensible comparisons.
- Build responsive results with headline savings, per-line rationale, top-three options, and lever contribution chart; support unique share URLs with private lead data stripped from public views and dynamic social previews.
- Add automated coverage for engine math and LLM output validation; write the day's truthful build-log entry.

## Work session 3 - leads, evidence, and submission readiness

- Add real backend lead storage, post-results email capture, transactional report email, rate limits, input limits, and a documented hard daily LLM spend cap.
- Add CI for lint, type checking, and tests; finish accessibility and responsive polish; deploy and verify the public URL.
- Complete required root documents: `README.md`, `ARCHITECTURE.md`, `BUILD_LOG.md`, `RETRO.md`, `TESTS.md`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, and `METRICS.md`.
- Customer conversation notes must come from three actual 10-15 minute interviews. Schedule and conduct these with the user; do not fabricate names or quotes. Capture genuine screenshots and a demo video for the README.
- Write the final truthful build-log entry and review the actual Git commit-day count. The brief expects at least five distinct days; three work sessions may need to be distributed across five or more dates to meet it.

## Scope rule

Prioritize all six required MVP features and mandatory submission files before bonus features. Keep every external price, quality claim, interview, test result, and build-log statement verifiable. No submission or publication is performed without the user's instruction.
