# 04. Feature Prioritisation & Strategic Selection

**Author:** Botta Navya  
**Frameworks Applied:** RICE Scoring Model, Impact vs. Effort 2×2 Matrix, User Value & Technical Feasibility Assessment, and Strategic Alignment with Code0's **Understand → Plan → Build** Workflow.

---

## 1. RICE Scoring Methodology & Assumptions

To rank the 15 product opportunities objectively, we use the standard **RICE** formula:

> **RICE Score = (Reach × Impact × Confidence) / Effort**

### Explicit Scoring Assumptions (Cohort Basis: 1,000 Active Code0 Workspace Developers / Quarter)
- **Reach (R):** Estimated active developers in a 1,000-developer cohort who encounter the problem and interact with the feature per quarter (`0–1,000`). *Note: These are explicit PM planning assumptions, not measured Frigga telemetry.*
- **Impact (I):** Intercom-style multiplier reflecting depth of productivity/safety lift per user: `3.0` = Massive, `2.0` = High, `1.0` = Medium, `0.5` = Low.
- **Confidence (C):** Evidence strength (`50%–95%`) weighted higher when Code0 v2.3.0 already contains the underlying primitives (Tree-sitter AST, SQLite index, Code Graph, Git Tree, MCP tools) and lower when external runtime/telemetry integrations are required.
- **Effort (E):** Estimated engineering person-months across VS Code extension host, webview React UI, backend graph APIs, and QA.

---

## 2. Complete RICE Prioritisation Table

| Rank | Feature Opportunity | Reach (R) | Impact (I) | Confidence (C) | Effort (E, pm) | RICE Score | Priority | Quadrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | **Blast-Radius & Change Impact Analyzer (ImpactLens)** | 850 | 3.0 | 85% | 3.0 | **722.5** | **P0 — Flagship** | High-Impact Strategic |
| **2** | **Hierarchical Architecture Visualizer & Sub-Graph Explorer** | 900 | 2.0 | 90% | 2.5 | **648.0** | **P0 — Quick Win** | Quick Win |
| **3** | **AI Agent Activity, Diff & Verification Ledger** | 800 | 2.0 | 85% | 2.5 | **544.0** | **P0 — Strategic** | Quick Win / Strategic |
| **4** | **Living Architecture & Smart Documentation Generator** | 750 | 1.5 | 85% | 2.0 | **478.1** | **P1 — High** | Quick Win |
| **5** | **Pre-Merge Code Change Risk Predictor** | 700 | 2.0 | 80% | 2.5 | **448.0** | **P1 — High** | High-Impact Strategic |
| **6** | **AI-Powered Guided Developer Onboarding Assistant** | 650 | 2.0 | 85% | 2.5 | **442.0** | **P1 — High** | High-Impact Strategic |
| **7** | **Repository Health & Architectural Drift Dashboard** | 650 | 1.5 | 85% | 2.0 | **414.4** | **P1 — Medium-High** | Quick Win |
| **8** | **Semantic & Intent-Aware Code Search** | 850 | 2.0 | 75% | 3.5 | **364.3** | **P1 — Medium-High** | High-Impact Strategic |
| **9** | **Team Developer Knowledge Graph & ADR Memory** | 650 | 2.0 | 75% | 3.0 | **325.0** | **P2 — Medium** | Strategic Bet |
| **10** | **Structural Technical Debt & Churn Hotspot Detector** | 550 | 1.5 | 80% | 2.5 | **264.0** | **P2 — Medium** | Moderate / Targeted |
| **11** | **Intelligent Cross-Repo & Contract Dependency Mapping** | 700 | 2.5 | 70% | 5.0 | **245.0** | **P2 — Medium** | Long-Term Strategic |
| **12** | **Cross-Service Contract Breaking-Change Analyzer** | 600 | 2.5 | 65% | 4.5 | **216.7** | **P2 — Medium** | Long-Term Strategic |
| **13** | **Personalized Developer Learning Paths** | 400 | 1.5 | 75% | 2.5 | **180.0** | **P3 — Low** | Low-Priority / Niche |
| **14** | **Intelligent Cross-Repo Bug & Stack-Trace Investigation** | 550 | 2.0 | 65% | 4.5 | **158.9** | **P3 — Long-Term** | Long-Term Ecosystem (Vörr) |
| **15** | **AI-Generated Refactoring & Modernization Roadmaps** | 450 | 2.0 | 60% | 4.0 | **135.0** | **P3 — Low** | Long-Term / Complex |

---

## 3. Impact vs. Effort Matrix & Quadrant Classification

```text
  HIGH IMPACT (2.0 – 3.0)
     ▲
     │   [QUICK WINS]                          [HIGH-IMPACT STRATEGIC]
     │   • #2 Hierarchical Arch Visualizer     • #1 ImpactLens (Blast-Radius) ★
     │   • #3 Agent Verification Ledger        • #5 Pre-Merge Risk Predictor
     │   • #6 Guided Onboarding Assistant      • #8 Semantic Code Search
     │   • #4 Living Docs Generator            • #11 Cross-Repo Contract Map
     │                                         • #12 Schema Breaking Analyzer
     ├─────────────────────────────────────────────────────────────────────────►
     │   [INCREMENTAL / NICHE]                 [LONG-TERM / DEPRIORITIZED NOW]
     │   • #7 Repo Health Dashboard            • #14 Cross-Repo Bug + Vörr Trace
     │   • #10 Tech Debt Hotspot Detector      • #15 AI Refactoring Roadmaps
     │   • #13 Personalized Learning Paths
     ▼
  LOW IMPACT (1.0 – 1.5)         LOW EFFORT (<=2.5pm) ─────────► HIGH EFFORT (>=3.0pm)
```

### Quadrant Breakdown
1. **Quick Wins (High Impact, ≤2.5 pm Effort):**
   - *Hierarchical Architecture Visualizer (#2)*, *AI Agent Verification Ledger (#3)*, *Living Docs Generator (#4)*, *Repo Health Dashboard (#7)*.
   - Why: Directly resolve visible UX friction in `graph.png`, `trace.png`, and `chat.png` using data Code0 already indexes locally.
2. **High-Impact Strategic Features (Massive Impact, 3.0–3.5 pm Effort):**
   - *Code0 ImpactLens — Blast-Radius Analyzer (#1)*, *Semantic Code Search (#8)*, *Team Knowledge Graph (#9)*.
   - Why: Establish an unassailable moat over Cursor/Copilot—turning Code0's multi-repo graph into an active safety and comprehension engine.
3. **Long-Term Opportunities (High Complexity / Cross-Product Dependencies, 4.0–5.0 pm):**
   - *Cross-Repo Contract Mapping (#11)*, *Schema Breaking-Change Analyzer (#12)*, *Cross-Repo Bug Investigation via Vörr AI (#14)*, *AI Refactoring Roadmaps (#15)*.
   - Why: Require deeper schema registries or tighter production observability coupling with Frigga's Vörr/Shankh services.
4. **Low-Priority Features (Lower Immediate Reach/Urgency):**
   - *Personalized Learning Paths (#13)* — valuable once core graph clarity and guided onboarding exist, but narrow Day-1 reach compared to everyday engineering safety.

---

## 4. Multi-Dimensional Evaluation of Top Contenders

| Feature | User Value | Technical Feasibility | Strategic Alignment (`Understand → Plan → Build`) |
| --- | --- | --- | --- |
| **#1 Code0 ImpactLens (Blast-Radius)** | **Critical:** Answers *"what breaks if I change this?"* across local & uncloned repos | **High:** Uses existing SQLite AST + cross-repo graph + Git churn | **10/10:** Bridges **Understand** directly into **Plan** guardrails before **Build** |
| **#2 Hierarchical Architecture Visualizer** | **High:** Eliminates the 400-node hairball & fixes non-web repo failures | **High:** Frontend layout + AST role tagging | **9/10:** Makes Code0's flagship **Code Graph** & **Functions** surfaces immediately legible |
| **#3 AI Agent Verification Ledger** | **High:** Directly combats Stack Overflow's 66% AI debugging/trust tax | **High:** Hooks into `agent-tools-mcp.js` & Git Tree | **9/10:** Makes **Build** (`Auto` / `Coffee Mode`) auditable and enterprise-safe |

---

## 5. Selection of Top Three Proposals & Final Justification

We select the **top three RICE-ranked opportunities** for full Feature Proposals (Part 6):

1. **Proposal 1 (Selected for Complete PRD — Part 7): Blast-Radius & Automated Change Impact Analyzer (`Code0 ImpactLens`)** — *RICE: 722.5*  
   *Justification:* Code0's core promise is *"Understand your codebase before you change it."* Currently, Code0 displays static graphs (`graph.png`), but leaves developers to manually trace downstream breakage before editing. `ImpactLens` turns Code0's unique cross-repo index into an automated pre-edit safety shield—a capability single-repo assistants like Cursor or Copilot fundamentally cannot match on uncloned services.
2. **Proposal 2: Hierarchical Architecture Visualizer & Sub-Graph Explorer** — *RICE: 648.0*  
   *Justification:* Highest-reach quick win (`900/1000`). Fixing the dense graph overlap (`graph.png`), filtering `*.test.ts` files out of `ENTRY` nodes (`trace.png`), and supporting non-HTTP entry points (`chat.png` 500 error) dramatically boosts first-impression adoption.
3. **Proposal 3: AI Agent Activity, Diff & Verification Ledger** — *RICE: 544.0*  
   *Justification:* Directly neutralizes the #1 industry blocker to agentic coding (trust & verification overhead). Pairing Code0's `Plans` and `Coffee Mode` with per-turn test verification, diff summaries, and instant rollback completes the **Understand → Plan → Build → Verify** loop.
