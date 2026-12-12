# 08. Complete Product Requirements Document (PRD) — Code0 ImpactLens

**Product Name:** Code0 (CodeZero AI IDE — `frigga.code0`)  
**Feature Name:** `Code0 ImpactLens` — Pre-Edit Blast-Radius & Automated Change Impact Analyzer  
**Document Owner:** Botta Navya (Product Management Intern Candidate)  
**Target Release:** Code0 v2.4.0 – v2.5.0  
**Status:** Implementation-Ready Specification  

---

## 7.1 Product Overview

### Product & Feature Identity
- **Product Name:** Code0 (CodeZero AI IDE, VS Code Extension `frigga.code0`)
- **Feature Name:** **Code0 ImpactLens** (Blast-Radius & Automated Change Impact Analyzer)

### Background
Code0 v2.3.0 already indexes multi-repository codebases locally via `web-tree-sitter` WASM parsers and `sql.js`, builds a cross-repository `Code Graph`, traces `Functions` execution flows, and orchestrates coding agents (`claude`, `codex`, `copilot`, `cursor-agent`) through `Planned`, `Auto`, and `Coffee Mode` workflows. However, Code0 currently presents its graph as a passive 400-node network (`graph.png`) without answering the single highest-stakes question a developer asks before editing code: *"If I modify this function, schema, or endpoint, what breaks across my local and uncloned repositories?"*

### Product Vision
Make **ImpactLens** the safety layer between **Understand** and **Plan/Build** inside Code0—ensuring neither human engineers nor autonomous AI agents ever modify shared code blind to downstream cross-repository consequences.

### Problem Statement
Developers working in multi-repository and legacy systems spend excessive time manually tracing reverse dependencies before refactoring or changing API contracts, and AI coding agents routinely introduce downstream regressions because single-repo type-checkers cannot see uncloned consumer services.

### Objectives
1. Deliver deterministic 1-hop, 2-hop, and cross-repository blast-radius analysis inside VS Code in under 3 seconds.
2. Quantify change risk (0–100) using transparent structural, historical churn, and test-coverage signals.
3. Integrate impact findings directly into Code0 `Plans` and MCP agent toolchains (`agent-tools-mcp.js`) prior to code execution.

### Scope (In-Scope for MVP / v1.0)
- Symbol-level, file-level, and staged Git diff blast-radius queries across local + connected organizational repositories.
- Languages supported in MVP: TypeScript, TSX, JavaScript, Python (expanding to Go, Java, C#, Ruby in Phase 5).
- Isolated Blast-Radius Sub-Graph view inside the `CodeZero` panel + Insights Side Drawer.
- Explainable Risk Score (`Low`, `Medium`, `High`, `Critical`) with exact factor breakdown.
- Direct `"Inject Impact Checklist into Plan"` and MCP tool `code0_get_blast_radius` for AI agents.

### Out-of-Scope Requirements (v1.0)
- Automated PR generation across external sister repositories (only advisory previews/plans in v1.0).
- Runtime distributed tracing / APM ingestion (handled by Frigga's separate **Vörr AI** integration in future phases).
- Non-Git version control systems (SVN, Perforce, Mercurial).
- Automatic code rewriting without explicit user plan approval.

### Assumptions
- Repositories are already indexed by `dist/indexer.js` and connected to the user's Frigga organization.
- Cross-repository inferred edges (`HTTP`/`RPC`) are accessible via the Code0 backend API (`code0.backendUrl`).
- Users have VS Code `^1.90.0` and an active Frigga account session for cross-repo queries (local-only mode works offline for single-repo traversal).

### Constraints
- **Local-First Privacy:** Raw source code must remain on the developer's disk; only symbol identifiers, file paths, and structural edge queries may traverse the network.
- **Zero UI Freeze:** All AST traversal and BFS graph queries must run off the VS Code extension host main thread (`indexer.js` worker / async Webview).
- **Deterministic Core:** Risk scores and caller lists must be computed deterministically—never hallucinated by an LLM.

---

## 7.2 User Personas

*(Full persona profiles also documented in [09_User_Personas_and_Stories.md](./09_User_Personas_and_Stories.md).)*

### Persona 1: Junior Software Developer — *Aarav Menon (23, SDE-1, 6 months tenure)*
- **Goals:** Ship assigned Jira tickets safely without breaking production services; build a mental model of unfamiliar repositories quickly.
- **Responsibilities:** Implementing UI components, writing bug fixes, updating API payloads, adding unit tests.
- **Frustrations:** Afraid to refactor shared helpers because *"I don't know who else calls this"*; overwhelmed by 400-node dependency hairballs; wastes hours pinging seniors on Slack.
- **Pain Points:** Cannot distinguish safe local edits from breaking cross-service changes; AI assistants generate edits that pass local tests but break downstream consumers.
- **Needs:** Plain-English impact summaries, visual 1-hop/2-hop call maps, and explicit lists of test files to run before opening a PR.
- **Expected Product Value:** Confident, independent shipping from Week 2 onward with dramatically fewer review rollbacks.

### Persona 2: Senior Software Engineer — *Priya Nair (30, Senior Backend/Full-Stack Engineer)*
- **Goals:** Refactor core services and shared authentication/billing libraries without causing multi-repo outages; review PRs quickly.
- **Responsibilities:** Designing cross-service APIs, reviewing 5–10 PRs/day, mentoring juniors, driving architectural quality.
- **Frustrations:** Switching across 6 VS Code windows or cloning unmaintained repos just to verify an API field rename; debugging AI-generated regressions.
- **Pain Points:** Single-repo TypeScript compilers miss HTTP/JSON consumers in other repos; existing `Code Graph` hides edges or lacks pre-edit diff filtering.
- **Needs:** Sub-2-second blast-radius queries across uncloned repos, confidence tags (`Verified AST` vs. `Inferred HTTP`), and automatic agent plan guardrails.
- **Expected Product Value:** Eliminates cross-repo grep tax and lets AI agents execute safe multi-file refactors in `Planned` / `Coffee Mode`.

### Persona 3: Engineering Team Lead — *Vikram Rao (36, Engineering Manager / Tech Lead, 12-person squad)*
- **Goals:** Maintain high delivery stability (DORA metrics) as the team adopts AI coding agents; reduce onboarding time and PR review bottlenecks.
- **Responsibilities:** Sprint planning, technical risk sign-off, architecture governance, mentoring leads.
- **Frustrations:** High PR rework rates when engineers miss hidden downstream impacts; team velocity dropping due to unplanned hotfixes.
- **Pain Points:** No visibility into whether an upcoming change touches high-churn, untested critical hubs before merging.
- **Needs:** Objective Risk Scores, test-gap indicators, and team-wide architectural consistency across AI-assisted plans.
- **Expected Product Value:** Measurable drop in cross-service regressions and faster onboarding ramp for new hires.

---

## 7.3 User Stories

| ID | User Story | Acceptance Criteria Summary |
| --- | --- | --- |
| **US-01** | **As a** Senior Software Engineer, **I want** to right-click any exported function or type and run *Analyze Blast Radius* **so that** I can see every local and cross-repo caller before modifying its signature. | Context menu action opens ImpactLens sub-graph within 3s showing 1-hop, 2-hop, and cross-repo consumers with confidence badges. |
| **US-02** | **As a** Junior Software Developer, **I want** an explainable 0–100 Risk Score on my staged changes **so that** I know whether my edit is safe or requires senior review. | Staged diff trigger computes weighted score (`Low/Med/High/Critical`) displaying exact factors (fan-in, churn, cross-repo count, missing tests). |
| **US-03** | **As a** Backend Developer, **I want** to inspect uncloned downstream repository consumers directly inside VS Code **so that** I do not have to clone 10 sister repos locally. | Clicking an uncloned consumer node opens a read-only code snippet preview from the Code0 org index showing the exact calling line. |
| **US-04** | **As an** AI Agent Operator, **I want** Code0's `Planned` mode to automatically run ImpactLens on target symbols **so that** the generated plan includes backward-compatibility and test steps. | Plan generation invokes `code0_get_blast_radius` via MCP and appends an `Impacted Consumers & Tests` section to the Plan card. |
| **US-05** | **As a** Developer, **I want** test files separated from production entry/consumer nodes by default **so that** my blast radius separates real runtime breakage from test updates. | ImpactLens groups test suites into an explicit `Affected Test Suites` tab/badge instead of polluting runtime dependency hops. |
| **US-06** | **As a** Tech Lead, **I want** ImpactLens to flag impacted modules that have zero linked test files **so that** I can require regression tests before merge. | Any affected consumer without a matched test edge displays an amber `No Test Coverage Detected` badge. |
| **US-07** | **As a** Developer working offline or on an air-gapped branch, **I want** local single-repo blast radius to work without backend connectivity **so that** core impact analysis never blocks my workflow. | When `backendUrl` is unreachable, ImpactLens completes local SQLite traversal and displays a non-blocking `"Cross-repo index offline"` banner. |
| **US-08** | **As a** Full-Stack Developer, **I want** to filter blast-radius edges by `Explicit Import` vs. `Inferred Service Call` **so that** I can prioritize verified compiler-level breaks first. | Filter pills toggle edge types dynamically without reloading the graph. |
| **US-09** | **As a** Developer reviewing a large diff, **I want** ImpactLens to highlight only the impacted ego sub-graph rather than all 400 repo nodes **so that** the visualization remains crisp and readable. | Sub-graph renders strictly the root symbol + impacted nodes (capped/clustered cleanly above 75 nodes with expand controls). |
| **US-10** | **As a** Code0 User, **I want** to see the index freshness timestamp of every uncloned repository in my impact report **so that** I know if cross-repo results reflect recent commits. | Each cross-repo group displays `Indexed Xh ago` and offers a 1-click `Request Re-index` action if stale (>24h). |

---

## 7.4 Functional Requirements

| ID | Requirement Description | Priority | Expected Behaviour | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| **FR-01** | **Symbol & File Context Menu Trigger** | P0 | Adds `CodeZero: Analyze Blast Radius` to editor context menu, Command Palette (`code0.analyzeBlastRadius`), and Explorer file menu. | Invoking on any TS/TSX/JS/Python symbol or file launches ImpactLens panel within 500ms showing loading progress. |
| **FR-02** | **Staged Git Diff Impact Scan** | P0 | Integrates a `"Scan Staged Changes"` button inside `Git Tree` (`CHANGES` panel) to analyze all modified exported symbols in one pass. | Parses `git diff --cached`, extracts changed symbol signatures, and aggregates union blast radius across all modified files. |
| **FR-03** | **Multi-Hop Local Graph Traversal** | P0 | Traverses reverse dependency edges in local `sql.js` index up to configurable depth (`1`, `2`, or `3` hops; default `2`). | Returns acyclic caller tree with exact file paths, line numbers, and edge types (`import`, `call`, `inheritance`) in `<1.5s` for repos ≤5,000 files. |
| **FR-04** | **Cross-Repository Consumer Resolution** | P0 | Queries `code0.backendUrl` with symbol/route identifiers to fetch downstream consumers in connected org repositories (cloned or uncloned). | Returns cross-repo consumer nodes tagged with repo name, file path, line number, edge confidence (`verified` / `inferred`), and index age. |
| **FR-05** | **Explainable Risk Score Engine (0–100)** | P0 | Computes deterministic score using 4 weighted factors: Cross-Repo Consumers (35%), Local Fan-In Centrality (25%), 90-Day Git Churn (20%), Uncovered Test Ratio (20%). | Displays numeric score, severity tier (`0–29 Low`, `30–59 Medium`, `60–84 High`, `85–100 Critical`), and itemized score breakdown drawer. |
| **FR-06** | **Isolated Blast-Radius Sub-Graph Canvas** | P0 | Renders a clean hierarchical left-to-right or radial ego graph anchored on the target symbol/file, hiding unrelated workspace nodes. | Displays target node in center/left, Hop-1, Hop-2, and Cross-Repo tiers clearly labeled with zero overlapping node labels at default zoom. |
| **FR-07** | **Edge Confidence & Evidence Inspector** | P1 | Clicking any edge opens an evidence popover showing the AST import statement or inferred HTTP route match from source metadata. | Shows exact matching snippet (or metadata signature for uncloned repos) and confidence level (`100% AST` vs. `Inferred`). |
| **FR-08** | **Test Suite Separation & Gap Detection** | P0 | Classifies `*.test.*`, `*.spec.*`, `__tests__/*` separately from production callers and flags production callers lacking linked test nodes. | Production blast radius excludes test files by default; `Affected Tests` section lists matched tests and highlights uncovered modules. |
| **FR-09** | **Uncloned Repo Snippet Preview** | P1 | Allows clicking any uncloned cross-repo consumer node to inspect a read-only structural context preview without cloning the repo. | Opens read-only preview pane with repository name, file path, symbol context, and `"Open in Browser / Clone"` link. |
| **FR-10** | **Editor Inline CodeLens Summary** | P2 | Optionally displays subtle CodeLens above exported functions/classes (`Code0 Impact: 6 callers · 2 repos · Risk 64`). | Configurable via `code0.impactLens.codeLens` (default `true` for exported symbols); clicking opens ImpactLens panel. |
| **FR-11** | **Plan-Guard & MCP Tool Exposure** | P0 | Exposes `code0_get_blast_radius` in `dist/agent-tools-mcp.js` and invokes it automatically during Code0 `Planned` mode drafting. | When a plan modifies a symbol with Risk ≥ 60, the Plan UI displays an `Impact Warning` banner and appends affected consumer checks. |
| **FR-12** | **Interactive Node Filtering & Depth Control** | P1 | Provides toolbar controls for Hop Depth (`1` / `2` / `3`), Edge Type (`All`, `AST Only`, `Cross-Repo`), and Repository filter. | Updating any filter re-renders the sub-graph in `<200ms` without re-querying the backend. |
| **FR-13** | **Index Freshness & Stale Warning** | P1 | Displays last-indexed timestamp per referenced repository and warns if any impacted repo index is >24 hours stale. | Shows amber indicator with 1-click `Re-index Repository` trigger (`code0.reindexRepository`). |
| **FR-14** | **Offline / Local-Only Graceful Degradation** | P0 | Detects unreachable `code0.backendUrl` or unauthenticated sessions and executes local AST blast radius cleanly. | Displays local results with non-blocking notice: `"Cross-repo impact unavailable offline; showing local workspace only."` |
| **FR-15** | **Export Impact Brief to Markdown / Chat** | P2 | Provides a `"Copy Impact Summary"` / `"Send to Chat"` button generating a structured Markdown table for PR descriptions or Chat context. | Copies formatted Markdown summary or injects concise impact context directly into active Code0 `Chat` thread. |
| **FR-16** | **Telemetry & Feedback Controls** | P1 | Captures anonymized opt-in latency, score bucket, and user thumbs-up/down accuracy feedback on inferred edges (zero source code logged). | Feedback submission persists flag reason (`False Positive`, `Missing Edge`, `Helpful`) for graph extractor tuning. |

---

## 7.5 Non-Functional Requirements

| Category | Requirement Specification |
| --- | --- |
| **Performance** | Local SQLite BFS traversal ≤1.5s (p95) on repositories up to 10,000 files; end-to-end local + cross-repo impact render ≤3.0s (p95); UI filter interactions ≤200ms. |
| **Scalability** | Sub-graph renderer must gracefully cap/cluster results exceeding 150 impacted nodes via folder/repo grouping so Webview memory stays `<250 MB`. |
| **Security** | Zero source file uploads; all network calls use authenticated Frigga HTTPS/TLS tokens; agent MCP calls respect `cursor-guard-hook.js` permissions. |
| **Privacy** | Strictly adheres to Code0's local-first model: only hashed/abstracted symbol signatures, routes, and dependency metadata are transmitted; opt-out respected for telemetry. |
| **Reliability** | Local traversal availability 99.9% independent of cloud connectivity; backend timeouts (5s) degrade gracefully to local-only results without crashing Extension Host. |
| **Accessibility** | Full keyboard navigation (`Tab`, `Arrow` keys across nodes, `Enter` to inspect), WCAG 2.1 AA contrast ratios in both VS Code Dark+ and Light+ themes, ARIA labels on graph badges. |
| **Usability** | Zero-configuration activation on indexed repos; progressive disclosure (summary Risk Card first, deep AST evidence on click) prevents cognitive overload. |
| **Maintainability** | Modular separation between `indexer.js` AST graph queries, `extension.js` command handlers, and React webview components; ≥80% unit test coverage via `vitest`. |
| **Compatibility** | VS Code `^1.90.0` on Windows, macOS, and Linux; compatible with `claude`, `codex`, `copilot`, and `cursor-agent` CLIs. |
| **Error Handling** | Unsupported languages display clear banner (`"AST blast-radius supports TS/JS/TSX/Python; showing file-level edges"`); no raw HTTP 500 stack traces surfaced in UI. |

---

## 7.6 User Journey (End-to-End Flow)

1. **User Opens VS Code:** `frigga.code0` activates on `onStartupFinished`, verifies Frigga auth & local SQLite graph readiness.
2. **User Opens Repository:** User opens `orbit-backend` (part of a multi-repo workspace alongside uncloned `pulse-service` and `orbit-frontend`).
3. **User Launches ImpactLens:** User edits `verifySession()` in `src/auth/token.ts` (or selects staged changes in `Git Tree`) and clicks **Analyze Blast Radius** (`FR-01` / `FR-02`).
4. **System Analyses Repository Information:** `indexer.js` queries local `sql.js` reverse edges (1–2 hops) and `Git Tree` 90-day churn while `extension.js` asynchronously queries `code0.backendUrl` for cross-repo consumers (`FR-03`, `FR-04`).
5. **User Receives Insights:** ImpactLens opens inside the `CodeZero` panel showing **Risk Score: 78/100 (High)**, 4 local callers, 3 cross-repo consumers (`pulse-service`, `orbit-frontend`, `Harbor-Accounts-Hub`), and 1 uncovered endpoint (`FR-05`, `FR-06`, `FR-08`).
6. **User Explores Results:** User toggles `Hop Depth = 2`, clicks the dashed edge to `pulse-service`, inspects the inferred `/api/v1/session/verify` evidence (`FR-07`, `FR-09`), and verifies index freshness (`2h ago`).
7. **User Takes Action:** User clicks **"Create Impact-Safe Plan"**, launching Code0 `Planned` mode pre-loaded with affected consumers and missing test targets (`FR-11`); coding agent proposes backward-compatible optional parameter + unit tests.
8. **System Measures Outcome:** Code0 logs anonymized latency, risk tier, whether plan steps were accepted, and thumbs-up/down edge accuracy (`FR-16`).

---

## 7.7 Workflow Diagrams

All five architectural and interaction diagrams are provided in valid Mermaid syntax below (and maintained separately in `src/diagrams/` and `10_User_Flows_and_Diagrams.md`).

### 1. User Workflow Diagram
```mermaid
flowchart TD
    A[Open Repository in VS Code] --> B{Trigger ImpactLens}
    B -->|Editor Context Menu / CodeLens| C[Select Symbol or File]
    B -->|Git Tree Panel| D[Scan Staged Changes]
    B -->|Chat Planned Mode| E[Agent Auto-Queries MCP]
    C --> F[Local SQLite AST + Cross-Repo Query]
    D --> F
    E --> F
    F --> G[Display Risk Score 0-100 & Sub-Graph]
    G --> H{Risk >= 60 or Cross-Repo Hit?}
    H -->|Yes| I[Inspect Uncloned Consumers & Test Gaps]
    H -->|No| J[Proceed with Standard Edit / Commit]
    I --> K[Inject Impact Checklist into Code0 Plan]
    K --> L[Approve Plan & Execute with Coding Agent]
```

### 2. System Architecture Diagram
```mermaid
flowchart LR
    subgraph VSCode["VS Code Extension Host (frigga.code0)"]
        EXT[extension.js\nCommands & CodeLens]
        IDX[indexer.js\nTree-sitter WASM + sql.js]
        MCP[agent-tools-mcp.js\nMCP Bridge]
        WEB[React Webview\nImpactLens UI]
    end
    subgraph LocalTools["Local Machine"]
        GIT[Local Git CLI\nChurn & Staged Diffs]
        CLI[Coding Agents\nClaude / Codex / Copilot / Cursor]
    end
    subgraph FriggaCloud["Frigga Backend (code0.backendUrl)"]
        API[Cross-Repo Impact API]
        ORG[(Org Structural Graph)]
    end
    EXT <--> IDX
    EXT <--> GIT
    EXT <--> WEB
    MCP <--> IDX
    CLI <--> MCP
    EXT <--> API
    API <--> ORG
```

### 3. Feature Interaction Flow
```mermaid
sequenceDiagram
    actor Dev as Developer
    participant UI as ImpactLens Webview
    participant Ext as Extension Host
    participant Local as Local sql.js Graph
    participant Cloud as Code0 Backend API

    Dev->>Ext: Run "Analyze Blast Radius" on verifySession()
    Ext->>UI: Open Panel (Loading State)
    par Local & Cloud Analysis
        Ext->>Local: Query 1-2 Hop Reverse Edges & Test Links
        Local-->>Ext: 4 Local Callers, 1 Uncovered Module (120ms)
    and
        Ext->>Cloud: POST /impact/resolve {repo, symbol, route}
        Cloud-->>Ext: 3 Cross-Repo Consumers + Evidence (850ms)
    end
    Ext->>Ext: Compute Deterministic Risk Score (78/100)
    Ext-->>UI: Render Sub-Graph, Risk Card & Test Gaps
    Dev->>UI: Click "Generate Contract-Safe Plan"
    UI->>Ext: Launch Code0 Plan with Impact Constraints
```

### 4. AI Processing Workflow
```mermaid
flowchart TD
    P1[User Requests Code Change in Chat] --> P2[Code0 Planner Identifies Target Symbols]
    P2 --> P3[MCP Call: code0_get_blast_radius]
    P3 --> P4[Deterministic Graph & Churn Engine Returns Consumers]
    P4 --> P5{Hedging or Ambiguous Cross-Repo Contract?}
    P5 -->|Yes| P6[Plan Guard Flags Unresolved Decision — Ask User]
    P5 -->|No| P7[LLM Synthesizes Contract-Safe Steps + Test Matrix]
    P6 --> P8[User Clarifies Scope]
    P8 --> P7
    P7 --> P9[User Reviews & Approves Plan]
    P9 --> P10[Coding Agent Executes Within Allowed Commands]
```

### 5. Data Flow Diagram
```mermaid
flowchart LR
    SRC[Local Source Files] -->|Parsed Locally via WASM| AST[Tree-sitter AST Symbols]
    AST --> SQL[(Local sql.js Graph)]
    GIT[Git Log & Diff] --> CHURN[90-Day Churn & Modified Symbols]
    CHURN --> SCORE[Risk Score Calculator]
    SQL --> SCORE
    SQL -->|Structural Map Only - No Source| SYNC[Org Cross-Repo Graph]
    SYNC --> MERGE[Impact Aggregator]
    SCORE --> MERGE
    MERGE --> VIEW[ImpactLens Sub-Graph & Plan Context]
```

---

## 7.8 UI/UX Wireframes

Five VS Code-inspired Dark+ wireframes have been designed and stored in `public/wireframes/` and `assets/wireframes/` (detailed specifications in [11_UI_Wireframes.md](./11_UI_Wireframes.md)):

1. **`01_main_impact_dashboard.svg` — Main Feature Dashboard:** Sidebar navigation (`Git Tree`, `Chat`, `Functions`, `Tasks`, `Graph`, `ImpactLens`), search bar, repository header, Risk Score summary cards (`78/100 High`), impacted repo counters, and quick `"Scan Staged Diff"` CTA.
2. **`02_repo_architecture_overview.svg` — Repository Architecture Overview:** Layered architectural tiers (`Entry / API`, `Business / Domain`, `Data / Storage`, `Tests Excluded Toggle`) solving the 400-node hairball problem.
3. **`03_interactive_dependency_viz.svg` — Interactive Blast-Radius Visualization:** Focused 1-hop / 2-hop / Cross-Repo ego sub-graph with solid AST import arrows, dashed inferred service arrows, hop filters, and node detail badges.
4. **`04_ai_insights_panel.svg` — AI Insights & Plan-Guard Panel:** Risk factor breakdown bars, uncloned consumer snippet preview (`pulse-service`), missing test alerts, and `"Create Contract-Safe Plan"` action button.
5. **`05_module_detail_explorer.svg` — Detailed Module Exploration Screen:** Deep symbol-level inspector showing function callers, 90-day Git churn timeline, inline blame owners, and verification test matrix.

---

## 7.9 Implementation Roadmap

| Phase | Timeline (Assumed) | Key Activities | Deliverables | Dependencies | Responsible Roles | Key Risks |
| --- | --- | --- | --- | --- | --- | --- |
| **Phase 1: Research & Validation** | Weeks 1–2 | Interview 10–15 multi-repo developers; validate Risk Score weights; audit Tree-sitter caller edge accuracy on 5 real repos | Validation Report, finalized Risk Score formula, UX clickable prototype | Access to test repos & beta users | PM, UX Researcher, Staff Engineer | Scoring weights feel noisy on monorepos |
| **Phase 2: MVP Development** | Weeks 3–6 | Build `sql.js` reverse adjacency index (`TS/JS/Python`); implement `/impact/resolve` backend API; build React ImpactLens sub-graph & Risk Card | Working ImpactLens extension build (MVP) + unit tests | `dist/indexer.js`, Code0 backend team | Extension Eng, Backend Eng, UI Eng | Backend latency >3s on large org graphs |
| **Phase 3: Integration & Testing** | Weeks 7–8 | Wire `code0_get_blast_radius` into `agent-tools-mcp.js` and `Planned` mode; implement offline fallback; run QA & accessibility audit | Integrated Plan-Guard build, QA sign-off, telemetry instrumentation | Phase 2 MVP, MCP SDK alignment | QA Eng, Extension Eng, AI/Agent Eng | Edge cases in staged diff symbol parsing |
| **Phase 4: Beta Launch** | Weeks 9–10 | Roll out behind feature flag (`code0.impactLens.enabled`) to 20–50 design-partner teams; monitor false-positive feedback & latency | Beta telemetry report, edge-extractor patches, updated docs | Opt-in beta orgs, telemetry pipeline | PM, DevRel, Backend Eng | Stale cross-repo indices causing missed hits |
| **Phase 5: Full Release** | Weeks 11–12 | Expand AST parity (Go, Java, C#, Ruby); publish Marketplace v2.4.0 update, changelog, and video walkthrough | General Availability release on VS Code Marketplace (`frigga.code0`) | Beta exit criteria met (`<0.5%` crash rate) | PM, Full Eng Team, Marketing/Docs | Support spike on custom framework routing |

---

## 7.10 Success Metrics

> **Note:** Baseline values do not exist publicly for `frigga.code0`; all numerical targets below are **explicit PM assumptions** to be calibrated during Phase 1/4 telemetry.

| KPI Metric | Definition & Measurement Method | Proposed Target *(Assumption)* |
| --- | --- | --- |
| **Time to Identify Related Modules** | Median elapsed seconds from opening ImpactLens to user clicking an affected consumer or Plan action | ≤ 10 seconds (vs. multi-minute manual cross-repo search) |
| **Time to Understand Unfamiliar Codebase** | Task-completion timer in controlled onboarding benchmark & self-reported survey | 30%–40% reduction in pre-edit discovery time |
| **Developer Task Completion Time** | Elapsed time from initial Chat/Plan creation to `git commit` / staged verification | ≥ 20% faster completion on multi-file refactors |
| **Feature Adoption Rate** | % of weekly active Code0 users invoking ImpactLens ≥1x/week (command, CodeLens, or Plan auto-trigger) | ≥ 35% WAU adoption within 60 days of GA |
| **Weekly Active Users (WAU) & Retention** | Cohort retention of users who run ImpactLens in Week 1 and return in Week 4 | ≥ 55% 4-week feature retention |
| **AI Recommendation Acceptance Rate** | % of ImpactLens-augmented Plans approved without removing impact-injected test/guard steps | ≥ 70% plan acceptance |
| **User Satisfaction (CSAT / Accuracy)** | In-panel thumbs-up / thumbs-down ratio + quarterly developer CSAT (1–5 scale) | ≥ 80% positive edge accuracy; ≥ 4.2/5 CSAT |
| **Error & Timeout Rate** | % of ImpactLens invocations ending in unhandled exception or backend timeout | `< 0.5%` error rate; `< 2%` timeout fallback rate |

---

## 7.11 Acceptance Criteria (System-Level Verification Checklist)

1. **Performance Gate:** Running `Analyze Blast Radius` on a 5,000-file TypeScript repository returns local callers in `≤ 1.5s` (p95) and cross-repo results in `≤ 3.0s` (p95).
2. **Graph Legibility Gate:** At 1-hop and 2-hop defaults, zero node labels overlap at 100% zoom, and test files (`*.test.*`, `*.spec.*`) are excluded from runtime blast-radius hops unless toggled on.
3. **Offline Resilience Gate:** Disconnecting network connectivity still renders full local blast radius within `1.5s` alongside a non-blocking offline notice—with zero uncaught exceptions.
4. **Plan-Guard Gate:** Triggering `Planned` mode on a symbol with `Risk Score ≥ 60` deterministically invokes `code0_get_blast_radius` and embeds impacted consumers + missing test alerts into the Plan UI before execution.
5. **Privacy Gate:** Network packet inspection confirms zero raw source file contents leave the local machine during any ImpactLens query.
6. **Accessibility Gate:** Every interactive element (tabs, filters, nodes, Plan CTA) is reachable via keyboard navigation and meets contrast standards in Dark+ and Light+ VS Code themes.
