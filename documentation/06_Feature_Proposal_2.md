# 06. Feature Proposal 2: Hierarchical Architecture Visualizer & Sub-Graph Explorer

**Priority:** P0 Quick Win (**RICE: 648.0**)  
**Author:** Botta Navya

---

## 1. Feature Title
**Hierarchical Architecture Visualizer & Sub-Graph Explorer (Next-Gen Code Graph & Functions)**

## 2. Executive Summary
Inspection of Code0's official `graph.png` and `trace.png` screenshots reveals two immediate comprehension barriers: at 400+ nodes, the force-directed `Code Graph` collapses into an overlapping visual hairball with `2,340` hidden internal edges, while `Functions` (`trace.png`) mixes `*.test.ts` files into `ENTRY` nodes and threw an HTTP 500 error on a non-HTTP VS Code extension repository (`chat.png`). This proposal upgrades `Code Graph` and `Functions` with **layered architectural swimlanes**, **click-to-isolate ego sub-graphs**, **automatic test/fixture filtering**, and **polyglot entry-point detection** (CLI, VS Code Extension, Workers, Queues).

## 3. Problem Statement
Developers opening Code0 on real multi-repository workspaces face visual overload in `Code Graph` and broken or noisy traces in `Functions`, reducing trust and comprehension speed on first use.

## 4. Existing Developer Pain Points
- Overlapping labels and dense radial edges in `graph.png` make tracing a single service boundary exhausting.
- `trace.png` displays test suites (`loopback.test.ts`, `permissions.test.ts`, `fs-tools.test.ts`) inside the `ENTRY` column alongside production `extension.ts`.
- Non-web repositories (VS Code extensions, CLI tools, cron workers) trigger unhandled exceptions (`500 Internal server error`) in the HTTP-centric feature extractor (`chat.png`).

## 5. Target Personas
- **Junior Software Developer:** Needs clean top-down architectural layers (`UI / Entry → Domain → Data`) instead of raw 400-node physics graphs.
- **Senior Software Engineer:** Needs instant 1-click isolation of a single module's neighborhood.
- **Engineering Team Lead:** Needs accurate architecture views without test files distorting system complexity.

## 6. Proposed Solution
Introduce three cohesive upgrades to Code0's visualization surface:
1. **Layout Mode Toggle (`Layered Architecture` | `Force Cluster` | `Ego Focus`):** Uses deterministic Dagre/ELK hierarchical layering grouped by inferred architectural tier (`Entry/API`, `Business/Domain`, `Data/Infra`, `Shared/Utils`).
2. **Interactive Ego-Graph Isolation:** Clicking any node isolates its 1-hop or 2-hop neighborhood and dims unrelated noise.
3. **Smart Entry Classifier & Empty-State Resilience:** Filters `*.test.*`/`*.spec.*`/`__tests__/` behind a toggle (`Show Tests: Off` by default) and classifies non-HTTP entry points (`activate()`, `main()`, CLI commands, queue listeners), replacing 500 errors with graceful empty/non-HTTP states.

## 7. Core Functionalities
- Architectural tier auto-classification + folder pattern overrides.
- 1-hop / 2-hop neighborhood isolation slider with breadcrumb history (`Foundry → extension.ts → open-repo.ts`).
- `Exclude Tests & Mocks` toggle enabled by default across `Code Graph` and `Functions`.
- Non-HTTP entry-point extractors (VS Code `package.json` activation events, CLI `bin`, event consumers).
- Edge-type filter pills (`Explicit Import`, `Inferred Service Call`, `Data Access`).

## 8. User Workflow
Open `Graph` or `Functions` → Default **Layered View** renders clean top-down tiers with tests hidden → Click `extension.ts` or `auth-controller` → Canvas smoothly zooms to 1-hop/2-hop neighborhood → Inspect edge evidence or toggle `Show Tests` to audit coverage.

## 9. User Journey
1. Junior developer opens a 13-repo workspace (`graph.png` scale).
2. Instead of a 400-node tangle, Code0 shows 13 collapsed Repository/Layer blocks with clean inter-repo edges.
3. Developer clicks `orbit-backend`, selects `Layered`, and inspects `API Routes → Controllers → Services → PostgreSQL Models` in 15 seconds.
4. Developer clicks `Functions` on a VS Code extension repo; instead of a 500 error, Code0 renders `Activation & Commands → Providers → Webviews`.

## 10. Technical Architecture
- **Indexer Tagging (`dist/indexer.js`):** Adds `role` (`entry_http`, `entry_cli`, `entry_ext`, `domain`, `data`, `test`) to indexed file metadata during Tree-sitter AST walk.
- **Backend Feature Extractor Fix:** Returns structured empty/non-HTTP entry collections (`200 OK` with `entryKind`) rather than throwing on zero HTTP controllers.
- **Webview Graph Renderer (`dist/webview/index.js`):** Integrates ELK.js / Dagre layout engine alongside existing force-directed renderer and adds neighborhood BFS filter state.

## 11. AI Integration Requirements
- Minimal LLM dependency for layout (deterministic graph layout is faster, cheaper, and hallucination-free).
- Optional 1-click **"Summarize This Layer / Sub-Graph"** button sending only the isolated node list to `Context-Aware Chat`.

## 12. Data Requirements
- File metadata field: `arch_tier`, `is_test_file`, `entry_point_kind`.
- User workspace config override: `code0.graph.excludePatterns`, `code0.graph.defaultLayout`.

## 13. Dependencies
- `dist/indexer.js` WASM Tree-sitter parsers.
- Code0 backend feature extraction service (fix for zero-route 500 exception).
- React webview canvas component in `dist/webview/index.js`.

## 14. Technical Feasibility
**High.** Uses standard deterministic graph layout libraries (ELK/Dagre) and lightweight AST heuristics over Code0's existing indexed nodes.

## 15. Risks and Limitations
- **Heuristic Misclassification:** Custom framework conventions may misclassify a domain helper as an entry point; mitigated by manual tier drag/override in settings.
- **Performance on Large Layered Graphs:** >500 simultaneous nodes in hierarchical layout can slow SVG/Canvas rendering; mitigated by collapsing folders/repos by default until expanded.

## 16. Expected Benefits
- Eliminates first-impression graph overwhelm.
- Fixes a real production error observed in Code0's own screenshots (`chat.png` 500 bug).
- Improves onboarding comprehension speed across every repo type (web, CLI, extension, worker).

## 17. Success Metrics *(Proposed Targets Marked as Assumptions)*
- **Graph Interaction Depth:** % of `Graph` opens resulting in node click / sub-graph drilldown *(Target assumption: ≥65%)*.
- **Functions Feature Error Rate:** Reduce non-web repo extraction failures from 500 error to `0%`.
- **Time to Locate Feature Entry Point:** *(Target assumption: <30 seconds in unfamiliar repos)*.

## 18. MVP Scope
- `Exclude Tests` toggle (on by default) in `Functions` and `Graph`.
- Click-to-isolate 1-hop/2-hop Ego View on `Code Graph`.
- Non-HTTP entry-point fallback preventing empty-route crashes.

## 19. Future Enhancements
- Save and share custom architectural diagrams/views per team (`"Auth Flow View"`).
- Export clean SVG / Mermaid architecture snapshots straight to Markdown PRs.
