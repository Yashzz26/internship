# Automated tests

Run from `web/` with `npm test` (Vitest).

| File | Coverage |
|---|---|
| `src/engine.test.ts` | Correct per-token monthly cost calculation |
| `src/engine.test.ts` | Recommendation respects the frontier quality floor |
| `src/engine.test.ts` | Zero repeated-prefix share yields zero cache savings |
| `src/engine.test.ts` | Zero batch-eligible traffic yields zero batch savings |
| `src/engine.test.ts` | Agentic task recommendation stays at balanced or frontier |
| `src/engine.test.ts` | Sequential lever savings reconcile without double counting |
| `src/engine.test.ts` | Code generation is not routed by default |
| `server/intake-schema.test.ts` | Valid structured workload preserves inferred-field flags |
| `server/intake-schema.test.ts` | Invalid enum, out-of-range values, and unexpected keys are rejected |
| `server/intake-schema.test.ts` | Unknown provider model is normalized and marked inferred |

Current result: 10 tests pass.

Day 3 adds CI checks for lint, TypeScript production build, and these tests. Database report routes, daily budget concurrency, and HTTP throttling currently lack automated integration tests because they require a Postgres service; they still need a configured-service check before public deployment.
