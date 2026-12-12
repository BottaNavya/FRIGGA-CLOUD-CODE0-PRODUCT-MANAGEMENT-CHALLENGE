# 13. Success Metrics & Measurement Framework

**Author:** Botta Navya  
**Product / Feature:** Code0 (`frigga.code0`) — `Code0 ImpactLens`

> **Baseline & Target Transparency Notice:** Frigga Cloud Labs does not publish internal Code0 product telemetry. Therefore, no baseline numbers are fabricated here. All proposed targets below are explicitly marked as **[Assumption]** hypotheses to be baselined during Phase 1 validation and Phase 4 Beta.

---

## 1. North Star & Goal Hierarchy

- **North Star Metric:** **Weekly Verified High-Risk Edits** — number of multi-file or cross-repo code changes completed through Code0 where downstream consumers and tests were surfaced and reviewed *prior* to commit/PR.
- **Product Outcome Pillars:**
  1. **Comprehension Speed:** Shrink the ~58% program comprehension overhead (Xia et al., 2018).
  2. **Change Safety:** Prevent silent cross-repo regressions.
  3. **Feature Engagement & Trust:** Drive sustained adoption of ImpactLens inside `Planned` and `Graph` workflows.

---

## 2. Core KPI Specification Table

| KPI Name | Exact Definition | Measurement Method & Instrumentation | Proposed Target *(Assumption)* | Guardrail / Counter-Metric |
| --- | --- | --- | --- | --- |
| **Time to Identify Related Modules** | Elapsed seconds from triggering `Analyze Blast Radius` until user clicks an affected consumer or Plan action | Client-side monotonic timer (`t_action - t_trigger`) logged anonymized in extension host | **≤ 10 seconds** *(Assumption)*; ≥60% faster than manual benchmark | Ensure speed doesn't drop edge completeness |
| **Time to Understand Unfamiliar Codebase** | Time taken by new/unfamiliar developer to locate entry point + downstream dependencies in benchmark task | Controlled Phase 1 & Phase 4 onboarding study + user survey comparison | **30%–40% reduction** *(Assumption)* vs. control group without ImpactLens | Task correctness / quiz accuracy |
| **Developer Task Completion Time** | Median minutes from opening a multi-repo Plan/Chat task to final `git commit` in `Git Tree` | Timestamp delta (`commit_ts - plan_start_ts`) across opted-in sessions | **≥ 20% reduction** *(Assumption)* on cross-repo tasks | Post-merge revert / hotfix rate |
| **Feature Adoption Rate** | `(WAU running ≥1 ImpactLens scan) / (Total Code0 WAU)` | Anonymized event counter (`impactLens.invoked` via Context Menu, Git Tree, CodeLens, or MCP) | **≥ 35% of Code0 WAU** within 60 days of GA *(Assumption)* | Dismissal / immediate close `<2s` rate |
| **Weekly Active Users (WAU) & 4-Week Retention** | % of users who run ImpactLens in Week 1 and invoke it again in Week 4 | Cohort retention query on anonymized hashed installation ID | **≥ 55% 4-week retention** *(Assumption)* | CodeLens disable rate (`codeLens=false`) |
| **AI Recommendation Acceptance Rate** | % of ImpactLens-augmented Plans approved by developer without deleting impact-injected checks | Plan approval diff event (`impact_steps_kept / impact_steps_injected`) | **≥ 70% acceptance** *(Assumption)* | Plan cancellation rate |
| **User Satisfaction (CSAT & Accuracy)** | In-panel thumbs-up/down ratio on inferred edges + 1–5 CSAT micro-survey | Inline feedback widget (`Helpful`, `False Positive`, `Missing Edge`) | **≥ 80% positive accuracy; ≥ 4.2 / 5.0 CSAT** *(Assumption)* | False-positive report volume |
| **Error & Timeout Rate** | % of ImpactLens runs failing with unhandled error or >5s backend timeout | Extension Host error telemetry + HTTP status bucket logging | **`< 0.5%` crash/error rate; `< 2.0%` timeout rate** *(Assumption)* | Silent empty-result rate |

---

## 3. Measurement Plan & Instrumentation Privacy

1. **Zero Source Code Telemetry:** Telemetry events transmit only opaque event names, elapsed millisecond buckets, numeric node/edge counts, language ID (`ts`, `py`), and hashed installation IDs—preserving Code0's strict local-first privacy promise.
2. **Pre-Launch Baseline (Phase 1):** During Weeks 1–2, run a 10-developer controlled benchmark comparing standard IDE search vs. ImpactLens prototype on 3 standardized cross-repo tasks to establish true empirical baselines.
3. **A/B Rollout Guardrails (Phase 4 Beta):** Compare Beta cohort against non-ImpactLens Code0 users on `Plan` rejection rates, `Coffee Mode` rollback frequency, and backend latency before expanding to 100% GA.
