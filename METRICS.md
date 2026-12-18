# Product metrics

## Measurement status

There is no product analytics SDK or server-side event collection in the current prototype. Do not report any numbers as observed usage. Use these definitions for a later consent-aware measurement pass, or record them manually during usability sessions. Minimize collection of user-entered workload details; do not put prompt descriptions, company names, emails, or cost figures in analytics events.

## North-star measure

**Weekly validated optimization actions:** number of distinct teams in a week that complete an analysis and then document a real next step to test or reject at least one recommendation against representative workloads. A displayed estimate alone does not qualify. Initially this can be measured through observed usability sessions and voluntary follow-up, not inferred from page views.

## Funnel definitions

| Event | Definition | Minimum properties |
|---|---|---|
| `analysis_started` | User edits or adds a workload in a fresh session | session-scoped random ID, date, app version |
| `analysis_completed` | Results render after inputs are confirmed | workload count bucket, completion time bucket |
| `recommendation_reviewed` | User opens or navigates to a recommendation detail | task category, current/recommended tier only |
| `report_shared` | User explicitly requests a share link | saved vs fragment mode; never the report ID or URL |
| `ai_intake_requested` | User explicitly submits a description for drafting | success/failure category; never description text |
| `validation_action_recorded` | User voluntarily reports a real test or rejection | action category, self-reported only |

These events are proposals; none are currently emitted to an analytics service. If implemented, provide notice, consent where required, retention limits, and a deletion process. Avoid cross-site identifiers.

## Quality and safety measures

- **Estimate comprehension:** share of observed users who can explain that savings are modeled and identify at least one assumption.
- **Recommendation validation rate:** recommendations tested on representative prompts / recommendations users planned to test; self-reported, not inferred.
- **AI intake cost:** actual provider-reported charge per successful intake and per active day, compared with the reserved cap.
- **Reliability:** report-save success rate, API error rate, and p95 response time, separated from local-only sessions.
- **Privacy requests:** count and resolution time for deletion or data questions if collection is later added.

## First validation targets (hypotheses, not commitments)

In three interviews, determine whether workload-level spend attribution is a recurring problem and what evidence users need before model changes. In five observed prototype sessions, look for task completion without help, correct interpretation of estimate uncertainty, and input fields users cannot reasonably supply. Do not set growth or conversion targets until those sessions establish a baseline. The next decision is whether to narrow the workflow, revise assumptions, or invest in hosted report storage—not whether an unvalidated savings number looks impressive.
