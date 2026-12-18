# LLM Cost Optimizer - 3-day plan

**Schedule:** Day 1 was Wednesday, 2026-12-16; Day 2 was Thursday, 2026-12-17; Day 3 is Friday, 2026-12-18.

## Assignment constraints

The brief requests a six-day take-home, commits on at least five distinct calendar days, six build-log entries, and three real customer conversations. The three-calendar-day deadline cannot meet the five-day commit threshold or six-day schedule. Do not backdate commits, pad the build log, or invent interviews. Commit real progress on Dec 16, 17, and 18 and report the actual count. Before today's commit the repo has one distinct commit day (Dec 16); after today's commit it will have two (Dec 16 and 17).

The assignment PDF stays outside this repository.

## Day 1 - Wednesday, 2026-12-16

**Completed:** Reviewed the brief, created the local repository and GitHub remote, scaffolded the Vite/React/TypeScript app, built the editable multi-line workload form with browser persistence, added a six-provider starter catalog and source-linked list pricing, and implemented the current monthly baseline. The production build succeeded. Day 1 work is in the Git history. The actual hours field in `BUILD_LOG.md` still needs the applicant's time.

## Day 2 - Thursday, 2026-12-17

**Completed:** Added deterministic task-floor model recommendations, top-three model comparison cards, sequential downgrade/cache/batch/routing/20% capacity savings, a results page with annual savings and a lever chart, share URLs without PII, and server-side structured AI intake with Zod validation and editable inferred fields. Added 10 automated checks (7 cost-engine and 3 intake-schema cases), sourced quality-tier/prompt/price documentation, and local API + Vite proxy startup. Tests and the production build pass.

The optimizer uses explicit heuristics (including a 90% cache-hit rate and easy-task routing shares). These are planning estimates, not quality promises. At the end of Day 2, share URLs were fragment-only and AI intake used OpenAI; Day 3 adds optional Postgres sharing and migrates intake to Gemini. AI still requires a private server-side key; manual entry works without it. The applicant confirmed four actual hours for each build-log day.

## Day 3 - Friday, 2026-12-18

- Added optional Postgres persistence for public workload-only report records, shareable `/r/:id` URLs with Open Graph metadata, IP throttling for AI intake, and an atomic UTC daily reservation cap for AI requests. Intake now targets Gemini 4 Hydrogen; it requires `GEMINI_API_KEY` and database configuration. Manual estimation remains local.
- Added CI for lint, type checking/build, and tests; GitHub Actions passed on the deployment commit. Deployed and verified the free Render web service and Postgres report round trip. Added consent-based one-time report email delivery; it remains disabled until Resend credentials and a verified sender are configured. The database expires after 30 days (Jan 17, 2027), so export or upgrade before expiry if reports need retention. Dynamic social images and customer interviews remain incomplete.
- Drafted `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, `METRICS.md`, and `RETRO.md`. Added public desk-research references separately from the empty interview template. Captured real app screenshots and a short demo recording. The retrospective still needs the applicant's personal reflection; genuine interview notes remain outstanding.
- Customer conversation notes must come from three actual 10-15 minute interviews. The user must conduct these and supply genuine notes; never invent names or quotes. Capture genuine screenshots and demo video if time permits.
- Write the truthful Day 3 build-log entry, commit actual work, and calculate the distinct commit-day count. Three dates remains below the assignment's five-day threshold.

## Scope rule

Prioritize a working cost optimizer and required files over bonus features. Three days is very tight for all six MVP features, storage/email/deployment integrations, and real interviews. Complete what can be verified and disclose any gaps plainly. Keep prices, quality claims, interviews, test results, and build-log statements verifiable.
