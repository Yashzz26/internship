# Go-to-market plan

## Initial customer and problem hypothesis

The first audience to test is a small software team that has moved an AI feature from prototype to production and now has several workloads, multiple model choices, and no dedicated cost analyst. The working problem hypothesis is that engineers can see provider invoices but struggle to connect the bill to workload-level decisions: which tasks can move to a cheaper model, which prompts repeat enough to benefit from caching, and which requests can wait for batch processing. This is a hypothesis, not a conclusion from customer interviews. Three conversations are required by the assignment and have not yet been conducted or documented.

## Positioning

ModelMeter is an independent planning checkup for teams that want to understand possible LLM cost reductions before changing production traffic. A visitor can enter workloads manually or draft them from a plain-English description when the server-side AI integration is configured. The calculator applies visible, deterministic assumptions and compares model options using a sourced starter price catalog. It does not promise a specific bill reduction, verify answer quality, or replace provider invoices and benchmarks.

## Low-cost validation sequence

1. Conduct three 10–15 minute conversations with people who currently operate an LLM workload. Ask about the last time they investigated AI spend, the tools and spreadsheets they used, what made a model switch risky, and what evidence they would need before acting. Record date, role (with consent), questions, and anonymized notes; do not lead with the proposed solution. These conversations are still outstanding.
2. Ask each participant to walk through one recent cost decision using a sanitized example. Compare their mental model and required inputs with the workload form. Do not request API keys, prompt contents, customer data, or invoices containing sensitive information.
3. Share the local prototype with a small number of engineers and observe whether they can enter one workload, understand the assumptions, and explain the recommended trade-off. Count completion and confusion points; do not treat a favorable reaction as purchase intent.
4. Only after evidence supports the problem, test a lightweight landing page and a consent-based “talk through your estimate” action. Measure qualified starts, completed reports, and voluntary follow-up requests rather than raw page views alone.

## Channels and initial message

Start with direct conversations in developer communities and personal engineering networks where LLM operators already discuss production costs. Share a short, transparent walkthrough that explains the assumptions and shows how to validate a recommendation on representative prompts. Avoid cold mass outreach, unsupported savings claims, or implying that a provider endorses the tool. A possible message is: “See which parts of your LLM workload may be worth testing on a lower-cost model. ModelMeter shows its math and trade-offs; you verify quality before changing traffic.”

## Guardrails and next decision

Keep the browser estimator usable without an account. The current app stores local inputs in browser storage; saved sharing and AI intake are optional backend paths. The prototype includes an explicitly requested one-time email link, with no marketing messages; live delivery is disabled until a verified sender and Resend key are configured. Add retention and deletion controls before broader contact capture. Do not send workload data to an LLM without clear user action. The next go/no-go decision should follow the three interviews and an observed usability session. If operators already have reliable workload attribution or will not risk a model switch without evaluation evidence, narrow the product around a specific underserved workflow instead of claiming broad optimization value.
