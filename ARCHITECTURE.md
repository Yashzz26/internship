# Architecture

## Stack

The browser app is React + TypeScript with Vite. Workload forms and the deterministic estimator run locally in the browser. A small Express/TypeScript service provides the optional plain-English intake endpoint. It calls the OpenAI Responses API only from the server, uses a strict JSON Schema response, and validates the response again with Zod. The key is loaded from `web/.env` and is never part of the client bundle. The API returns a clear error when no key is configured; manual entry still works.

## Data flow

```mermaid
flowchart TD
  A[Manual workload form] --> B[Reviewed workload state]
  C[Plain-English description] --> D[Express /api/intake]
  D --> E[OpenAI Responses API<br/>strict JSON schema]
  E --> F[Zod validation and model ID normalization]
  F --> B
  B --> G[Deterministic TypeScript cost engine]
  H[Versioned model and price catalog] --> G
  G --> I[Results, comparisons, lever chart]
  B --> J[Browser local storage]
  I --> K[Share URL fragment]
```

The API accepts at most 2,000 characters, limits JSON bodies to 8 KB, and times out the model request after 20 seconds. If the key is missing, the provider is unavailable, the call times out, or the response is invalid/refused, the UI retains the description and tells the user to use the manual form. Rate limiting and a hard daily spend cap remain Day 3 work; the endpoint should not be exposed to the public internet before those protections and the cap are configured.

## Cost flow and lever order

For a line, monthly list cost is `requests × (input tokens × input rate + output tokens × output rate) / 1,000,000`. The engine then:

1. Chooses the cheapest listed model at or above a task-specific planning tier, and records the difference from today's bill (which can be negative if the selected quality floor implies an upgrade).
2. Estimates prompt-cache savings on that recommended model only. It assumes 90% hits on the repeated prefix and prices the remaining 10% as cache writes where write prices are represented. No Google cache estimate is made because explicit storage fees depend on cache duration.
3. Applies the model/provider's documented batch discount only to the user-entered eligible share of spend remaining after caching.
4. Applies a task-specific easy-traffic split to remaining spend, using the cheapest listed small model for that portion. Chat 20%, classification/extraction 30%, summarisation 30%, and RAG/Q&A 15% are planning assumptions; code and agentic traffic default to no routing.
5. Applies the assignment's hypothetical 20% committed-capacity discount to the final remainder.

Each lever discounts only the remaining modeled spend, so the chart contributions reconcile to current spend minus optimized spend. The engine is deterministic and never asks an LLM to decide model quality or calculate prices. Quality floors are broad, source-linked planning categories; they are not benchmark guarantees. The actual prompt and workload should be evaluated before switching.

## Share links and privacy

Clicking “Copy share link” serializes only report workload fields into a URL fragment. The browser restores and recalculates the report when someone opens that URL. Email and company fields are not part of the fragment or the current app. Fragment-based sharing works as a browser link but does not yet provide a server-side unique report record, crawler-readable Open Graph metadata, or a dynamic social image. Those require the Day 3 persistent report route.

## Day 3 architecture steps

Choose a persistent backend for reports and leads, add email delivery, and add per-IP rate limits and a strict $5/day AI spend cap before making the API public. Store private lead details separately from public report inputs. Serve public report routes with Open Graph tags and an image containing the savings figure, with no private data. Add CI and deploy after credentials are configured. At 10,000 reports/day, cache catalog versions, queue transactional mail, measure actual provider usage for cache/routing assumptions, and separate deterministic page traffic from metered AI calls.
