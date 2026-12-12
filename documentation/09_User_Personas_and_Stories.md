# 09. User Personas & User Stories

**Author:** Botta Navya  
**Context:** Detailed user research personas and backlog-ready user stories supporting `Code0 ImpactLens` and Code0's **Understand → Plan → Build** workspace.

---

## Part A: Detailed User Personas

### Persona 1: Junior Software Developer — Aarav Menon
- **Demographics & Context:** 23 years old | SDE-1 (Backend & TypeScript) | 6 months at a 60-person SaaS company running 14 microservices.
- **Technical Environment:** VS Code, GitHub Copilot / Code0 (`Auto` & `Planned` modes), TypeScript, Node.js, PostgreSQL.
- **Goals:**
  - Complete assigned sprint tickets independently without constant hand-holding.
  - Understand how requests flow from API routes through services to databases.
  - Avoid breaking staging or production builds on PR merge.
- **Responsibilities:**
  - Implementing new API endpoints, fixing bugs in unfamiliar modules, updating shared types, writing unit tests.
- **Frustrations:**
  - Opening a 400-node dependency graph feels overwhelming; doesn't know where execution starts.
  - Test files (`*.test.ts`) clutter feature entry points, making it hard to tell production code from tests.
  - Fear of modifying shared helpers because hidden consumers live in uncloned repositories.
- **Pain Points:**
  - Spends 60%+ of ticket time reading files and asking seniors *"Which repo calls this endpoint?"*
  - AI coding assistants occasionally propose plausible edits that fail integration tests downstream.
- **Needs:**
  - Clean layered architecture views, plain-English Risk Scores (`Low / High`), and an explicit checklist of tests to run before committing.
- **Expected Product Value:** Faster onboarding ramp, higher PR first-pass approval rate, and reduced anxiety when editing shared code.

---

### Persona 2: Senior Software Engineer — Priya Nair
- **Demographics & Context:** 30 years old | Senior Full-Stack / Platform Engineer | 6 years experience | Owns auth, billing, and shared SDKs across 18 repositories.
- **Technical Environment:** VS Code with `claude` CLI + `codex` CLI orchestrated via Code0 (`Planned` & `Coffee Mode`).
- **Goals:**
  - Refactor core modules and upgrade shared contracts cleanly with zero cross-service incidents.
  - Review teammates' and AI-generated PRs in minutes instead of hours.
  - Eliminate repetitive manual `grep` searches across repositories she hasn't cloned locally.
- **Responsibilities:**
  - System architecture, cross-service API design, high-risk refactoring, PR reviews, mentoring SDE-1/SDE-2 engineers.
- **Frustrations:**
  - Single-repo `tsc --noEmit` gives false confidence when REST/HTTP consumers sit in separate repos.
  - Unattended AI edits sometimes modify out-of-scope files or skip regression checks.
- **Pain Points:**
  - Context switching across multiple VS Code windows to trace cross-repo callers.
  - Verifying *"almost right"* AI code consumes more time than coding manually when impact isn't bounded upfront.
- **Needs:**
  - Sub-2-second cross-repo blast-radius queries, confidence distinction (`Verified AST` vs. `Inferred HTTP`), and automatic pre-plan impact injection into MCP agent context.
- **Expected Product Value:** Reclaims deep-work hours, speeds up cross-repo refactoring safely, and unlocks high-trust `Coffee Mode` automation.

---

### Persona 3: Engineering Team Lead — Vikram Rao
- **Demographics & Context:** 36 years old | Engineering Manager / Tech Lead | Leads 12 engineers (mix of junior, mid, senior) across 3 product squads.
- **Technical Environment:** VS Code, GitHub PR reviews, DORA delivery dashboards, Code0 organization admin.
- **Goals:**
  - Keep deployment frequency high while protecting change failure rate (CFR) as AI adoption scales across the team.
  - Reduce new-hire time-to-first-meaningful-PR from 5 weeks to under 2 weeks.
  - Ensure architectural boundaries and test discipline remain consistent.
- **Responsibilities:**
  - Sprint planning, architecture governance, risk review on high-impact changes, onboarding ownership, engineering metrics.
- **Frustrations:**
  - Senior engineers get pulled into Slack interruptions all day to explain tribal repo relationships.
  - Production incidents caused by "small" DTO edits breaking an uncloned consumer service.
- **Pain Points:**
  - Lack of objective visibility into which modules carry high coupling + high churn risk before PRs merge.
- **Needs:**
  - Objective Risk Scores, uncovered-test indicators, team-wide repository indexing freshness, and auditable AI execution plans.
- **Expected Product Value:** Measurably lower cross-service regression rate, fewer mentorship bottlenecks, and safer team-wide AI adoption.

---

## Part B: Prioritized User Stories & Acceptance Criteria

1. **US-01 (Cross-Repo Caller Discovery — P0)**  
   *As a Senior Software Engineer, I want to right-click any exported function or type and run "Analyze Blast Radius" so that I can see every local and cross-repo caller before modifying its signature.*  
   - **Acceptance Criteria:** Command triggers in `<500ms`; displays 1-hop local, 2-hop transitive, and cross-repo consumers within `3s`; clearly labels `Verified AST` vs. `Inferred Service Call`.

2. **US-02 (Explainable Risk Scoring — P0)**  
   *As a Junior Software Developer, I want an explainable 0–100 Risk Score on my staged changes so that I know whether my edit is safe or requires senior review.*  
   - **Acceptance Criteria:** Displays numeric score + badge (`Low 0–29`, `Medium 30–59`, `High 60–84`, `Critical 85–100`) and expands to show exact percentage weights (cross-repo count, fan-in, churn, test gaps).

3. **US-03 (Uncloned Consumer Inspection — P1)**  
   *As a Backend Developer, I want to inspect uncloned downstream repository consumers directly inside VS Code so that I do not have to clone 10 sister repos locally.*  
   - **Acceptance Criteria:** Clicking any uncloned consumer node opens a read-only preview displaying repo name, file path, line range, and calling signature without cloning the repo.

4. **US-04 (Automatic Plan-Guard Integration — P0)**  
   *As an AI Agent Operator, I want Code0's Planned mode to automatically run ImpactLens on target symbols so that the generated plan includes backward-compatibility and test steps.*  
   - **Acceptance Criteria:** `Planned` mode invokes `code0_get_blast_radius` via MCP; if `Risk >= 60`, plan UI embeds an `Impacted Consumers & Required Tests` block prior to user approval.

5. **US-05 (Test File Separation — P0)**  
   *As a Developer, I want test files separated from production entry/consumer nodes by default so that my blast radius separates real runtime breakage from test updates.*  
   - **Acceptance Criteria:** `*.test.*`, `*.spec.*`, and `__tests__/` files are excluded from runtime hop counts by default and listed in a separate `Affected Test Suites` drawer.

6. **US-06 (Missing Test Coverage Warnings — P0)**  
   *As an Engineering Team Lead, I want ImpactLens to flag impacted modules that have zero linked test files so that I can require regression tests before merge.*  
   - **Acceptance Criteria:** Impacted production files with zero matched test edges display an amber `No Test Coverage Detected` tag and are included in the plan checklist.

7. **US-07 (Offline Local-Only Mode — P0)**  
   *As a Developer working offline or on an air-gapped branch, I want local single-repo blast radius to work without backend connectivity so that core impact analysis never blocks my workflow.*  
   - **Acceptance Criteria:** When backend API is unreachable or times out (>5s), local `sql.js` blast radius still renders with a non-blocking offline notice.

8. **US-08 (Edge-Type Filtering — P1)**  
   *As a Full-Stack Developer, I want to filter blast-radius edges by Explicit Import vs. Inferred Service Call so that I can prioritize verified compiler-level breaks first.*  
   - **Acceptance Criteria:** Filter pills (`All Edges`, `AST Imports Only`, `Service Calls Only`) update the canvas in `<200ms` without re-querying backend.

9. **US-09 (Focused Sub-Graph Clarity — P0)**  
   *As a Developer reviewing a large diff, I want ImpactLens to highlight only the impacted ego sub-graph rather than all 400 repo nodes so that the visualization remains crisp and readable.*  
   - **Acceptance Criteria:** Default canvas renders strictly target + impacted hop nodes with zero overlapping labels; >75 nodes auto-group by folder/repo.

10. **US-10 (Index Freshness Transparency — P1)**  
    *As a Code0 User, I want to see the index freshness timestamp of every uncloned repository in my impact report so that I know if cross-repo results reflect recent commits.*  
    - **Acceptance Criteria:** Each external repo displays `Indexed Xh ago`; repos older than 24h show an amber badge and 1-click `Re-index` button.

11. **US-11 (Export Impact Summary for PRs — P2)**  
    *As a Developer opening a Pull Request, I want to copy a Markdown Blast-Radius Brief in one click so that reviewers immediately see what I verified.*  
    - **Acceptance Criteria:** `"Copy PR Impact Brief"` copies a clean Markdown table listing Risk Score, impacted repos, and test checks verified.

12. **US-12 (Staged Git Diff Pre-Commit Scan — P0)**  
    *As a Senior Engineer, I want to scan all staged changes in Git Tree before committing so that multi-file edits are checked together.*  
    - **Acceptance Criteria:** Clicking `"Scan Staged Diff"` inside `Git Tree` aggregates blast radius across all staged modified symbols into one unified view.
