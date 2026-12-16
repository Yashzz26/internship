# LLM Cost Optimizer - 3-day plan

**Schedule:** Day 1 is Wednesday, 2026-12-16; Day 2 is 2026-12-17; Day 3 is 2026-12-18. Today is Day 1.

## Assignment constraints

The brief requests a six-day take-home, commits on at least five distinct calendar days, six build-log entries, and three real customer conversations. The user's deadline is three calendar days, so the five-day commit threshold and six-day schedule cannot be met. Do not backdate commits, pad the build log, or invent interviews. Make real commits on the three available dates and report the actual count. Current count: 1 distinct date (2026-12-16). Today's initial commit contains repository setup and planning, not application code.

The assignment PDF is intentionally kept outside this repository.

## Day 1 - Wednesday, 2026-12-16: scope, foundation, first vertical slice

**Done today:** Reviewed the full assignment; created the clean local repository `internship application`; kept the PDF outside it; added PDF/secrets ignores; scaffolded the React/TypeScript app; built the editable, browser-persisted multi-line form, initial six-provider price catalog, and live monthly baseline estimate; recorded pricing links and the architecture choice. The production TypeScript/Vite build succeeds.

**Remaining today:** Add a root quick-start and commit the working vertical slice. Add the actual time spent to the Day 1 build-log entry. The app is named ModelMeter; the stack is Vite, React, and TypeScript.

## Day 2 - Thursday, 2026-12-17: complete the core optimizer

- Finish deterministic downgrade, caching, batch, routing, and 20% committed-capacity scenarios, explaining the order and avoiding double-counting.
- Build responsive results: current and optimized spend, annual savings, per-line reasons, top-three options, and a lever chart. Add at least five cost-engine tests, including a no-double-count case.
- Add plain-English intake behind a server endpoint, schema validation, editable inferred values, graceful manual fallback, bounded request size, and full `PROMPTS.md`. Keep cost math deterministic.
- Add unique share URLs with public data excluding email/company and social preview metadata. Commit a working end-to-end optimizer and truthful Day 2 log.

## Day 3 - Friday, 2026-12-18: lead flow, quality, and deliverables

- Add real backend lead storage, post-results email capture, transactional email, IP rate limits, maximum input length, and a documented $5/day hard LLM spend cap. If integrations cannot be configured in time, document what works and what needs credentials; don't imply unconfigured services are live.
- Add CI for lint, type-check, and tests; finish responsive/accessibility polish; deploy and verify the live URL if credentials and hosting access are available.
- Complete required root documents: `README.md`, `ARCHITECTURE.md`, `BUILD_LOG.md`, `RETRO.md`, `TESTS.md`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, and `METRICS.md`.
- Customer conversation notes must come from three actual 10-15 minute interviews. The user must conduct these and provide real notes; never invent names or quotes. Capture genuine screenshots and a demo video for the README if time allows.
- Commit actual progress, write a truthful Day 3 log, and calculate the actual distinct commit-day count. Three dates (Dec 16-18) is below the brief's five-day threshold.

## Scope rule

Prioritize a working core cost optimizer, trustworthy results, and required deliverables before bonus features. Three days is a severe constraint for all six MVP features, integrations, and real interviews; complete what can be verified, disclose gaps plainly, and do not fabricate completion. Keep prices, quality claims, interviews, test results, and build-log statements verifiable. No submission or publication is performed without the user's instruction.
