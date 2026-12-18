# Unit economics

## Status and scope

This is an assumption-based first pass for the ModelMeter concept, not a forecast. There are no measured conversion, retention, support, or acquisition-cost data yet, and no customer interviews have been completed. The product is currently a prototype with browser-only manual estimation plus optional server integrations. The figures below describe what to measure and how to reason about a future hosted version; they should not be presented as actual operating results.

## Value unit

The useful unit is one completed workload checkup: a user enters at least one workload, sees a baseline and recommendations, and can explain which assumption or trade-off they would validate next. A page visit is not a value unit. Nor is a large modeled savings figure: the engine estimates opportunities from public prices and explicit assumptions but cannot establish real production savings or quality parity. Product analytics should therefore measure completed analyses and follow-up validation, not just estimated dollar totals.

## Cost drivers to measure

The manual estimator is client-side and its marginal compute cost should be low, but a hosted deployment still incurs hosting, database, observability, and support costs. Saved reports consume database storage and request capacity. AI intake adds variable model cost; it remains optional, rate-limited, and bounded by a database-backed daily reservation. A one-time user-requested email path is implemented but awaits a verified sender and Resend credentials; provider costs and privacy/support obligations must be measured before enabling it. Public provider prices, hosting plans, and usage limits can change, so no current vendor bill is inferred here.

For each month, record: active teams; completed reports; reports shared; AI intake calls and actual provider-reported cost; database size and reads/writes; hosting and email invoices; and support time. Calculate cost per completed report as the sum of attributable infrastructure, AI, email, and support costs divided by completed reports. Separately calculate cost per retained team and contribution margin only after a paid offer exists. Keep AI cost distinct from static traffic so free manual usage does not hide expensive AI usage.

## Illustrative scenario (assumptions, not measurements)

Suppose a future hosted tier had 1,000 monthly active users and 25% completed a report: that would be 250 completed reports per month. If 20% of those reports used AI intake, there would be 50 AI-assisted reports. At the prototype's fixed $0.05 budget reservation per request, the reserved envelope would be $2.50 for those requests, but this is not an invoice estimate and must be reconciled with actual usage and current pricing. If only 10% of completed reports led to a voluntary follow-up, that would be 25 follow-ups; again, this is a measurement target example, not observed demand. Exclude hypothetical savings from revenue calculations until users verify them.

## Monetization and decision gates

Potential models to test later include a free self-serve checkup with a paid team workspace, or a fixed-price assisted workload review. Do not introduce a percentage-of-savings fee before savings are verified; attribution would be disputable and could reward inflated estimates. A paid plan is justified only if interviews show recurring work such as tracking multiple environments, sharing controlled reports, or monitoring price changes. Before testing willingness to pay, obtain three genuine interviews and observe users completing representative analyses. Then test a clear price with qualified users, record objections, and compare revenue per retained team against measured service and support costs. Until that evidence exists, keep pricing and unit-economics conclusions explicitly open.
