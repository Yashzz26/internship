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
