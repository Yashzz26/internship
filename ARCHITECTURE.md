# Architecture

## Day 1 stack decision

ModelMeter starts as a React + TypeScript single-page app built with Vite. This gives the first iteration a quick local feedback loop and strict types for the workload and cost catalog. The current Day 1 implementation is browser-only: no user input is sent to a server, and workload state is saved to local storage on that device. This is a foundation, not the final architecture required for shareable reports, lead storage, server-side AI intake, or transactional email.

## Current data flow

```mermaid
flowchart LR
  A[Workload form] --> B[React state]
  B --> C[Local storage]
  B --> D[Deterministic cost function]
  E[Static model and price catalog] --> D
  D --> F[Monthly baseline estimate]
```

The user enters request volume and average input/output tokens. The calculator multiplies monthly token volume by the selected model's listed per-million-token price. All arithmetic runs in TypeScript in the browser. There are no network calls, account requirements, or API keys in this first slice.

## Current limits

The present estimate covers standard text input and output list prices only. It excludes prompt cache pricing, batch discounts, model downgrade suitability, routing splits, committed-capacity discounts, taxes, and provider-specific extras. DeepSeek values use the documented peak rate. Gemini 3.8 Flash uses its rate through December 31, 2026 and needs a scheduled price update before January 1, 2027. Price sources and the check date are in `PRICING_SOURCES.md`.

## Next architecture steps

On Day 2, add a deterministic recommendation and optimization layer that consumes an explicit catalog rather than making an LLM choose models or calculate costs. Add a server endpoint for optional plain-English parsing, validate its JSON output against a schema, and fall back to the manual form. The LLM key must remain server-side, input size and request frequency must be bounded, and the daily spend ceiling must be enforced before provider calls.

On Day 3, select a persistent backend and transactional email service for saved reports and leads. Public report routes must expose only workload and savings data; email and company fields remain private. Generate social preview metadata from the public report. Configure CI and deployment once hosting credentials are available. At 10,000 reports/day, move calculation/catalog versioning and persistence to server-backed services, cache static price/model metadata, queue email, apply per-IP and global rate limits, and monitor LLM spending separately from deterministic report traffic.
