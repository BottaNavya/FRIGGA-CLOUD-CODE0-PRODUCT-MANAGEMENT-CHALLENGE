# 05. Feature Proposal 1: Blast-Radius & Automated Change Impact Analyzer (`Code0 ImpactLens`)

**Priority:** P0 Flagship (**RICE: 722.5**) — *Selected for Complete PRD in [08_Complete_PRD.md](./08_Complete_PRD.md)*  
**Author:** Botta Navya

---

## 1. Feature Title
**Code0 ImpactLens: Pre-Edit Blast-Radius & Automated Change Impact Analyzer**

## 2. Executive Summary
`Code0 ImpactLens` transforms Code0's cross-repository Code Graph from a passive visual topology into an **active, pre-edit impact and risk engine**. Before a developer or AI coding agent modifies a symbol, file, or API route, ImpactLens traverses 1-hop, 2-hop, and cross-repository consumers (including uncloned organizational repositories), computes an explainable Risk Score (0–100), highlights missing test coverage, and embeds actionable verification steps directly into Code0's `Plan` and `Graph` views.

## 3. Problem Statement
Developers modifying shared utilities, data contracts, or service endpoints have no deterministic way inside VS Code to preview which downstream modules and sister repositories will be impacted—leading to broken staging builds, silent cross-service regressions, and AI-authored PRs that compile locally while breaking consumers elsewhere.

## 4. Existing Developer Pain Points
- Single-repo TypeScript/IDE type-checking stops at repository boundaries.
- Code0's current `Code Graph` (`graph.png`) draws 400+ nodes at once without isolating *"what breaks if I touch function X?"*.
- Engineers waste hours manually grepping across GitHub orgs or pinging Slack channels before touching shared DTOs.
- AI agents (`claude`, `codex`, `copilot`, `cursor-agent`) frequently refactor signatures without realizing uncloned downstream services depend on them.

## 5. Target Personas
- **Senior Software Engineer:** Needs instant cross-repo consumer visibility before refactoring core APIs or schemas.
- **Junior Software Developer:** Needs clear safety warnings and affected test files before editing unfamiliar shared modules.
- **Engineering Team Lead:** Needs objective blast-radius visibility during PR planning and risk review.

## 6. Proposed Solution
Embed an on-demand and pre-plan **ImpactLens Engine** inside Code0:
1. Triggered via right-click (`CodeZero: Analyze Blast Radius`), Editor CodeLens, Git staged diff inspection, or automatically during `Planned` / `Auto` mode plan generation.
2. Computes exact local AST callers + cross-repo inferred/explicit consumers across `N` hops.
3. Renders an isolated **Blast-Radius Sub-Graph** + **Impact Insights Drawer** + **Plan Guard Checklist**.

## 7. Core Functionalities
1. **Symbol & File Blast-Radius Traversal:** 1-hop direct callers, 2-hop transitive dependents, and cross-repo service consumers.
2. **Explainable Change Risk Score (0–100):** Weighted formula combining fan-in centrality, cross-repo consumer count, 90-day Git defect churn, and test proximity.
3. **Uncloned Consumer Alerts:** Flags affected files in sister repositories not checked out locally, with direct snippet previews from the Code0 org index.
4. **Test Coverage Gap Detection:** Identifies affected entry points or functions with zero linked test nodes.
5. **Plan & Agent Context Injection:** Automatically attaches impacted symbols and required regression checks to Code0 `Plans` before execution.

## 8. User Workflow
Open repo → Hover/select symbol or staged diff → Run **Analyze Blast Radius** → Inspect isolated graph & Risk Score → Review uncloned consumers & test gaps → Click **Add to Plan / Ask Agent** → Agent executes edits while respecting downstream contract constraints.

## 9. User Journey
1. **Trigger:** Engineer opens `auth/token-service.ts` to add a required claim to `verifySession()`.
2. **Analysis (<1.5s local + <2s org query):** ImpactLens queries local `sql.js` AST edges and Frigga backend cross-repo map.
3. **Insight:** Displays **Risk Score: 78/100 (High)** — 4 local callers, 3 cross-repo consumers (`orbit-backend`, `pulse-service`, `Harbor-Accounts-Hub`), 1 consumer (`pulse-service`) has no linked integration test.
4. **Action:** Engineer clicks **"Generate Contract-Safe Plan"**; Code0 drafts a backwards-compatible plan (optional parameter + deprecation notice) and lists impacted test suites.

## 10. Technical Architecture
- **Extension Host (`dist/extension.js`):** Exposes `code0.analyzeBlastRadius` command, CodeLens provider, and Git diff listener.
- **Local Graph Engine (`dist/indexer.js` + `sql-wasm.wasm`):** Reverse adjacency index (`target_symbol_id → source_symbol_id`) for sub-second 1-hop/2-hop BFS traversal.
- **Cross-Repo Impact Service (Code0 Backend):** Accepts symbol/route signatures and returns uncloned repo consumers with edge confidence (`explicit_import` vs. `inferred_http`).
- **MCP Tool (`dist/agent-tools-mcp.js`):** Exposes `get_blast_radius(symbol, depth)` so Claude/Codex/Copilot/Cursor agents query impact autonomously during planning.
- **Webview UI (`dist/webview/index.js`):** Renders the focused Blast-Radius Graph & Insights Panel.

## 11. AI Integration Requirements
- **Strict Grounding:** Risk scores and consumer lists must be 100% deterministic from AST/graph queries; LLM is used only to synthesize human-readable migration recommendations and plan tasks.
- **Hedging Prevention:** Integrates with Code0's existing plan hedging detector—if cross-repo impact is ambiguous, agent must ask the user rather than guessing.
- **Token Efficiency:** Injects compact symbol summaries + impacted file paths rather than dumping full uncloned files into agent context.

## 12. Data Requirements
- Local SQLite schema extension: `symbols`, `edges(source_id, target_id, edge_type, confidence)`, `test_links`, `git_churn_90d`.
- Backend index sync: exported symbols, HTTP/RPC route definitions, and inferred cross-repo consumer links per org repo.

## 13. Dependencies
- Code0 `dist/indexer.js` Tree-sitter parsers (C#, Go, Java, JS, Python, Ruby, TSX, TS).
- Code0 Backend Cross-Repo Graph API (`code0.backendUrl`).
- `Git Tree` commit history metadata.
- `Tasks/Plan` webview and `agent-tools-mcp.js`.

## 14. Technical Feasibility
**High.** All primary data sources—local WASM Tree-sitter ASTs, `sql.js` storage, Git commit history, cross-repo inferred edges, and MCP tool bridges—already exist in `frigga.code0` v2.3.0.

## 15. Risks and Limitations
- **Dynamic Dispatch / Reflection:** Reflection or string-interpolated URLs may produce missed or low-confidence edges; mitigated via explicit confidence badges (`Verified AST` vs. `Inferred`).
- **Graph Stale Index:** Unindexed recent pushes in sister repos could cause false negatives; mitigated by showing `Index Freshness` timestamps (`7h ago`, etc.) per affected repo.
- **Alert Fatigue:** Over-sensitive risk scores on trivial edits could train users to ignore warnings; mitigated by tunable thresholds and distinguishing breaking signature changes from internal body edits.

## 16. Expected Benefits
- Prevents cross-service breaking regressions before PR creation.
- Saves senior engineers hours of manual org-wide grepping.
- Makes AI-driven refactoring in `Auto` and `Coffee Mode` dramatically safer.

## 17. Success Metrics *(Proposed Targets Marked as Assumptions)*
- **Time to identify affected modules:** Measured from symbol selection to impact review *(Target assumption: ≤10 seconds vs. multi-minute manual search)*.
- **Adoption Rate:** % of `Planned` workflows invoking ImpactLens *(Target assumption: ≥40% within 60 days of GA)*.
- **Plan Modification Rate:** % of runs where users or agents adjust scope after viewing blast radius *(indicator of real decision value)*.
- **False-Negative / Error Rate:** Telemetry crash rate `<0.5%`; user-reported missing-edge feedback tracked via thumbs up/down.

## 18. MVP Scope
- Support TypeScript, JavaScript, TSX, and Python (highest coverage in Code0's WASM suite).
- 1-hop & 2-hop local + 1-hop cross-repo consumer traversal.
- Deterministic Risk Score (0–100) with breakdown tooltip.
- Focused Blast-Radius sub-graph view + "Inject into Plan" action.

## 19. Future Enhancements
- Full 8-language AST parity (Go, Java, C#, Ruby).
- GitHub PR Check / CI Gate integration publishing ImpactLens summaries on pull requests.
- Automated backward-compatibility shim generator for breaking API edits.
