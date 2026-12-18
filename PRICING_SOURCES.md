# Pricing sources

Prices below are USD per 1 million input/output tokens for standard text requests as checked on 2026-12-16. The app's first calculator uses these published list rates. It does not yet calculate caching, batch, routing, thinking-token, volume, or regional pricing. Those features are planned for Day 2. Recheck these pages immediately before submission because prices and model availability change.

## OpenAI

Official source: [API pricing](https://developers.openai.com/api/docs/pricing) — checked 2026-12-16.

| Model | Input / output per 1M tokens |
|---|---:|
| GPT-6.3 Astra | $8.00 / $40.00 |
| GPT-6.2 Sol | $2.00 / $10.00 |
| GPT-6 Luna | $0.10 / $0.50 |

## Anthropic

Official source: [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing) — checked 2026-12-16.

| Model | Input / output per 1M tokens |
|---|---:|
| Claude Fable 5.2 | $8.00 / $40.00 |
| Claude Sonnet 5.5 | $2.00 / $10.00 |
| Claude Haiku 5.5 | $0.10 / $0.50 |

## Google Gemini

Official source: [Gemini Developer API pricing](https://ai.google.dev/gemini-api/docs/pricing) — checked 2026-12-16.

The optional server-side intake integration was updated on 2026-12-18 to Gemini 4 Hydrogen. Its standard paid-tier list rate is $1.50 / 1M input tokens and $7.50 / 1M output tokens; the listed free tier is free of charge but may use submitted content to improve Google's products. The $0.05 application reservation is a conservative per-request budget reservation, not invoice reconciliation. Review current model prices and tier terms before enabling it for public users.

| Model | Input / output per 1M tokens |
|---|---:|
| Gemini 3.1 Pro Preview (prompt <=200K) | $2.00 / $12.00 |
| Gemini 3.8 Flash, through 2026-12-31 | $0.75 / $3.75 |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 |

Gemini 3.8 Flash's official page lists a price change effective 2027-01-01 ($1.50 input / $7.50 output); the app currently stores the rate in force on the check date.

## Mistral

Official source: [Mistral API pricing](https://docs.mistral.ai/inference/pricing) — checked 2026-12-16.

| Model | Input / output per 1M tokens |
|---|---:|
| Mistral Large 4 | $0.70 / $2.10 |
| Mistral Small 4 | $0.15 / $0.60 |
| Ministral 3 (3B) | $0.10 / $0.10 |

## DeepSeek

Official source: [DeepSeek Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) — checked 2026-12-16.

| Model | Input / output per 1M tokens |
|---|---:|
| DeepSeek V4 Pro (peak rate) | $1.32 / $3.96 |
| DeepSeek V4.1 Flash (peak rate) | $0.30 / $1.20 |

The published schedule has lower off-peak prices and cache-hit input pricing. The first-pass calculator uses peak, cache-miss list prices to avoid implying a scheduling/caching benefit before those levers are implemented. The provider's currently documented API lists two model families; a third model is not invented to satisfy a tier count.

## Groq-hosted open-weight models

Official source: [Groq supported models and prices](https://console.groq.com/docs/models) — checked 2026-12-16.

| Model | Input / output per 1M tokens |
|---|---:|
| GPT OSS 120B | $0.15 / $0.60 |
| Qwen 3.6 27B | $0.60 / $3.00 |
| GPT OSS 20B | $0.075 / $0.30 |

These are served through GroqCloud. Prices and model IDs are provider-specific and may change; consult the linked live table before relying on an estimate.

## Optimizer modifier sources and assumptions

The estimator applies modifiers sequentially on remaining spend. It uses a modeled 90% cache-hit rate and ordinary/list request costs; this is an illustrative scenario and must be checked against actual provider usage analytics. It does not add cache-storage fees for provider caches that charge separately; Google caching is excluded from the current calculation because explicit cache storage duration varies. Eligible prefix length, cache retention, and real hit rate can change results materially.

- **OpenAI prompt cache and background/batch pricing:** [Pricing](https://developers.openai.com/api/docs/pricing) and [prompt caching guide](https://developers.openai.com/api/docs/guides/prompt-caching) — checked 2026-12-17. Cached-input and 30-minute write rates are represented in the catalog for Astra, Sol, and Luna. Batch discount is 50% where the current model/API supports the applicable Batch endpoint. The routing calculator does not assume cache benefits after a model switch; it applies caching only to the recommended model.
- **Anthropic prompt cache:** [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) — checked 2026-12-17. The catalog uses the published cache-hit rate and five-minute write rate. **Message Batches:** [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) — all usage is documented at 50% of standard API prices; batch and cache discounts may stack. The estimator applies batch savings to the workload's declared eligible share after its cache scenario.
- **Google Gemini batch:** [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) — checked 2026-12-17. The model catalog uses the standard token rate current on the check date. Batch is modeled at 50% of standard for eligible paid-tier workloads. Google cache storage is not modeled yet, so no caching saving is shown for Gemini.
- **Mistral batch and cached input:** [API pricing](https://docs.mistral.ai/inference/pricing) and [Batch Processing](https://docs.mistral.ai/inference/batch-processing) — checked 2026-12-17. The documented batch discount is 50%. Only Large 4 currently has a listed cached-input price in the starter catalog; a normal input-price write is assumed.
- **DeepSeek cache:** [Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) — checked 2026-12-17. The direct API catalog lists V4 Pro and V4.1 Flash. The calculator uses peak cache-miss, cache-hit, and output prices for both. The published API currently exposes two families, so no direct mid-tier family is fabricated. Batch is not modeled for these entries.
- **Groq-hosted open-weight models:** [Supported models and prices](https://console.groq.com/docs/models) — checked 2026-12-17. The current catalog has no documented cache or batch savings modifier for these entries, so those levers contribute zero.

**Routing assumption:** Up to 30% of classification/extraction and summarisation traffic, 20% of chat, and 15% of RAG/Q&A traffic is treated as easy work that could run on the cheapest small-tier catalog model. Code generation and agentic/multi-step work are not routed by default. The routing estimate applies the small model's list-cost ratio to remaining spend, after cache and batch savings. This split is a scenario assumption, not measured workload evidence.

**Committed capacity assumption:** The remaining optimized spend is reduced by a flat 20%, matching the assignment brief's hypothetical Meterline discount. It is not a vendor quote or a statement of actual contracted pricing.
