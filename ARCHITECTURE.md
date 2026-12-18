# Architecture

## Stack

The browser app is React + TypeScript with Vite. Workload forms and the deterministic estimator run locally in the browser. A small Express/TypeScript service provides the optional plain-English intake endpoint. It calls Gemini 4 Hydrogen only from the server, requests JSON-schema output, and validates the response with Zod. `GEMINI_API_KEY` is loaded from the server environment and never reaches the client bundle. The API returns a clear error when no key is configured; manual entry still works.

## Data flow

```mermaid
flowchart TD
  A[Manual workload form] --> B[Reviewed workload state]
  C[Plain-English description] --> D[Express /api/intake]
  D --> E[Gemini generateContent<br/>JSON schema output]
  E --> F[Zod validation and model ID normalization]
  F --> B
  B --> G[Deterministic TypeScript cost engine]
  H[Versioned model and price catalog] --> G
  G --> I[Results, comparisons, lever chart]
  B --> J[Browser local storage]
  I --> K[POST /api/reports]
  K --> L[(Postgres public_reports)]
  L --> M[/r/:id Open Graph page]
  M --> N[GET /api/reports/:id]
  C --> O[Per-IP throttle + UTC budget reservation]
  O --> D
  O --> P[(Postgres ai_daily_budget)]
```

The API accepts at most 2,000 characters, limits JSON bodies to 8 KB, and times out the model request after 20 seconds. AI intake is limited to 8 requests per IP per minute and requires both the Gemini key and Postgres. It pins Gemini 4 Hydrogen, caps output at 1,800 tokens, and reserves $0.05 in an atomic UTC-day row per call, capped at $5; if the provider call fails the reservation remains spent, which is conservative. The fixed reserve is based on the current catalog price and must be reviewed when prices change. It does not reconcile provider invoices. Public reports contain only validated workload fields. A separate email table stores an address only after a user explicitly asks for a one-time message and the provider accepts delivery; the app sends no marketing. Report requests are rate-limited to five per IP per hour. Requests are parameterized and IDs are UUID-validated. Without Postgres, manual estimates and fragment-based sharing continue to work.

## Cost flow and lever order

For a line, monthly list cost is `requests × (input tokens × input rate + output tokens × output rate) / 1,000,000`. The engine then:

1. Chooses the cheapest listed model at or above a task-specific planning tier, and records the difference from today's bill (which can be negative if the selected quality floor implies an upgrade).
2. Estimates prompt-cache savings on that recommended model only. It assumes 90% hits on the repeated prefix and prices the remaining 10% as cache writes where write prices are represented. No Google cache estimate is made because explicit storage fees depend on cache duration.
3. Applies the model/provider's documented batch discount only to the user-entered eligible share of spend remaining after caching.
4. Applies a task-specific easy-traffic split to remaining spend, using the cheapest listed small model for that portion. Chat 20%, classification/extraction 30%, summarisation 30%, and RAG/Q&A 15% are planning assumptions; code and agentic traffic default to no routing.
5. Applies the assignment's hypothetical 20% committed-capacity discount to the final remainder.

Each lever discounts only the remaining modeled spend, so the chart contributions reconcile to current spend minus optimized spend. The engine is deterministic and never asks an LLM to decide model quality or calculate prices. Quality floors are broad, source-linked planning categories; they are not benchmark guarantees. The actual prompt and workload should be evaluated before switching.

## Share links and privacy

Clicking “Copy share link” first tries to save validated workload fields in Postgres and copy `/r/:id`. The public record contains no email or company details. Its HTML page supplies Open Graph title/description and hands the browser app a report ID to load. If the database is unavailable, the client falls back to a URL fragment; this is private to recipients of the link but is not crawler-readable. Dynamic social images and lead capture/email delivery are not implemented.

## Day 3 architecture steps

Before public deployment, configure the database and provider secrets, reconcile AI reservations against actual usage and selected model pricing, and add email/lead functionality only with consent, a privacy notice, and private lead storage. Generate a social image without exposing private data. At 10,000 reports/day, cache catalog versions and queue transactional mail; measure actual provider usage for cache/routing assumptions and separate deterministic page traffic from metered AI calls.
