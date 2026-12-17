# Model quality tiers

These are planning categories for recommendations, not a claim that every model in a tier is interchangeable. Public provider documentation describes model families and intended workload strengths; the app uses those descriptions to form a conservative first-pass floor. Teams should validate on their own representative prompts before changing production traffic. Model quality varies by prompt, language, output format, and task.

## Tier definitions used in the calculator

| Planning tier | Meaning in this tool |
|---|---|
| Frontier | Provider-designated most capable or flagship family. The highest floor for requests marked “must stay frontier.” |
| Balanced | Mid-size or general-purpose family intended to balance capability, speed, and price. For code generation, RAG/Q&A, and agentic work, “good enough” uses this floor. |
| Small | A smaller or high-throughput family. “Good enough” may use this floor for chat, classification/extraction, and summarisation. |

This mapping is judgment, not a benchmark score. “Cheapest that works” is exploratory: it selects the lowest-price listed small-tier model and should be validated with task-specific evaluations. Models are compared across providers by list cost; account discounts and deployment constraints are not represented.

## Current catalog placements

| Provider / model | Tool tier | Basis and source |
|---|---|---|
| OpenAI GPT-6.3 Astra | Frontier | OpenAI calls Astra its flagship model for hardest projects. [Model catalog](https://developers.openai.com/api/docs/models) |
| OpenAI GPT-6.2 Sol | Balanced | OpenAI describes Sol as its go-to model for everyday work and price-performance balance. [Model catalog](https://developers.openai.com/api/docs/models) |
| OpenAI GPT-6 Luna | Small | OpenAI describes Luna as its most efficient model for focused, high-volume tasks. [Model page](https://developers.openai.com/api/docs/models/gpt-6-luna) |
| Claude Fable 5.2 | Frontier | Anthropic positions Fable for demanding reasoning and long-horizon agentic work. [Model overview](https://platform.claude.com/docs/en/models/overview) |
| Claude Sonnet 5.5 | Balanced | Anthropic positions Sonnet as a balance of speed and intelligence. [Model overview](https://platform.claude.com/docs/en/models/overview) |
| Claude Haiku 5.5 | Small | Anthropic positions Haiku for high-volume, latency-sensitive classification, extraction, and routing. [Model overview](https://platform.claude.com/docs/en/models/overview) |
| Gemini 3.1 Pro Preview | Frontier | Google describes Pro as its generation's Pro model for multimodal understanding and agentic capabilities. [Gemini pricing/model docs](https://ai.google.dev/gemini-api/docs/pricing) |
| Gemini 3.8 Flash | Balanced | Google describes Flash for complex enterprise workflows and agentic/software work. [Gemini pricing/model docs](https://ai.google.dev/gemini-api/docs/pricing) |
| Gemini 3.5 Flash-Lite | Small | Google describes Flash-Lite for high-volume, cost-sensitive tasks. [Gemini pricing/model docs](https://ai.google.dev/gemini-api/docs/pricing) |
| Mistral Large 4 | Frontier | Mistral calls Large its most capable general-purpose model. [Model selection](https://docs.mistral.ai/inference/model-selection) |
| Mistral Small 4 | Balanced | Mistral describes Small as an efficient hybrid for general use. [Model selection](https://docs.mistral.ai/inference/model-selection) |
| Ministral 3 (3B) | Small | Mistral's smallest listed Ministral family member in the current catalog. [Pricing/model catalog](https://docs.mistral.ai/inference/pricing) |
| DeepSeek V4 Pro | Frontier | DeepSeek lists Pro as its larger model family with the higher capability/cost profile. [Models & pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek V4.1 Flash | Small | DeepSeek's current direct API catalog documents Flash and Pro only; Flash is the cost-efficient family. No separate direct mid-tier model is invented. [Models & pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| Groq-hosted GPT OSS 120B | Frontier | The hosted open-weight catalog offers a 120B family member. Parameter count is a catalog distinction, not a measured quality guarantee. [Groq models](https://console.groq.com/docs/models) |
| Groq-hosted Qwen 3.6 27B | Balanced | Mid-size model by published parameter count, used as a planning placement. [Groq models](https://console.groq.com/docs/models) |
| Groq-hosted GPT OSS 20B | Small | Smaller hosted GPT OSS family member. [Groq models](https://console.groq.com/docs/models) |

## Task floors in the current heuristic

- **Must stay frontier:** frontier floor for every task.
- **Good enough is fine:** small floor for chat, classification/extraction, and summarisation; balanced floor for code generation, RAG/Q&A, and agentic/multi-step work.
- **Cheapest that works:** small floor for every task, with a clear prompt-evaluation caveat.

The next iteration should replace these broad defaults with benchmark-backed, task-specific evaluations and user-editable constraints. The cost engine itself never uses an LLM to rank quality or calculate prices.
