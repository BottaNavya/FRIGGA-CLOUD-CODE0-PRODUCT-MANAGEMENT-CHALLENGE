# 03. Product Improvement Opportunities (15 Differentiated Proposals)

**Author:** Botta Navya  
**Context:** Grounded in Code0 (`frigga.code0` v2.3.0) architectural inspection (Tree-sitter WASM indexer, SQLite store, Code Graph, Feature Mapping, Git Tree, Plans/Tasks, Agent Diary, MCP Bridges) and empirical developer research.

---

## Summary Overview

| # | Feature Name | Core Gap Addressed | Complexity | Feasibility |
| --- | --- | --- | --- | --- |
| 01 | **Blast-Radius & Automated Change Impact Analyzer (ImpactLens)** | Pre-edit cross-repo breaking change blindness | Medium-High | High |
| 02 | **Hierarchical Architecture Visualizer & Sub-Graph Explorer** | 400-node force-directed "hairball" crowding | Medium | High |
| 03 | **AI-Powered Guided Developer Onboarding Assistant** | Steep Day-1 mental model ramp & senior mentorship tax | Medium | High |
| 04 | **Intelligent Cross-Repo & Contract Dependency Mapping** | Opaque inferred service edges & contract mismatches | High | Medium-High |
| 05 | **Semantic & Intent-Aware Code Search** | Keyword grep failures on domain/cross-repo logic | Medium-High | High |
| 06 | **Pre-Merge Code Change Risk Predictor** | Blindness to churn + coupling + test-gap risk | Medium | High |
| 07 | **Team Developer Knowledge Graph & ADR Memory** | Ephemeral single-agent diary & lost tribal decisions | Medium | High |
| 08 | **AI Agent Activity, Diff & Verification Ledger** | 66% "almost right" AI verification & trust gap | Medium | High |
| 09 | **Living Architecture & Smart Documentation Generator** | Stale READMEs & undocumented legacy workflows | Low-Medium | High |
| 10 | **Repository Health & Architectural Drift Dashboard** | Unchecked circular dependencies & test-entry pollution | Low-Medium | High |
| 11 | **Intelligent Cross-Repo Bug & Stack-Trace Investigation** | Multi-repo MTTR & disconnected telemetry | High | Medium |
| 12 | **Cross-Service Contract & Schema Breaking-Change Analyzer** | Silent REST/GraphQL/Protobuf payload regressions | High | Medium-High |
| 13 | **Structural Technical Debt & Churn Hotspot Detector** | Unquantified refactoring ROI across Git + Graph | Medium | High |
| 14 | **AI-Generated Refactoring & Modernization Roadmaps** | Ad-hoc debt sprints disconnected from execution tasks | Medium-High | Medium-High |
| 15 | **Personalized Developer Learning Paths** | One-size-fits-all onboarding across seniority levels | Low-Medium | High |

---

## Detailed Opportunity Specifications

### 1. Blast-Radius & Automated Change Impact Analyzer (`Code0 ImpactLens`)
- **Feature Name:** Blast-Radius & Automated Change Impact Analyzer (`Code0 ImpactLens`)
- **Problem Being Solved:** Developers and AI agents editing a shared function, DTO, or endpoint cannot easily see every upstream/downstream module, cross-repository consumer, and test suite affected before editing.
- **Target Users:** Backend, full-stack, and platform engineers; AI agent operators running `Planned` or `Coffee Mode`.
- **Proposed Solution:** An interactive pre-edit impact engine inside VS Code that computes 1-hop, 2-hop, and cross-repo blast radius for any selected symbol, file, or staged diff, assigns a 0–100 Risk Score, and injects an impact checklist directly into Code0 `Plans`.
- **How the Feature Works:** Queries the local `sql.js` Tree-sitter symbol graph + Frigga backend cross-repo call graph to traverse reverse dependencies (`callers`, `importers`, `HTTP consumers`), correlates git churn from `Git Tree`, detects missing test neighbors, and highlights affected nodes directly in `Code Graph` and `Editor Gutter`.
- **Expected Benefits:** Reduces unexpected cross-service regressions, speeds up pre-edit confidence, and stops AI agents from silently breaking uncloned downstream repos.
- **Technical Feasibility:** High—Code0 v2.3.0 already indexes AST symbols, cross-repo edges, and inferred service calls (`101 service-to-service` edges observed in `graph.png`).
- **Implementation Complexity:** Medium-High (requires deterministic multi-hop graph traversal, cross-repo impact API endpoint, and Plan-Guard integration).
- **Dependencies:** `dist/indexer.js`, `sql-wasm.wasm`, Code0 backend cross-repo graph service, `Tasks/Plan` webview.
- **Potential Limitations:** Dynamic reflection, runtime dependency injection, or string-constructed URLs may yield inferred edges requiring confidence labels rather than 100% static certainty.

---

### 2. Hierarchical Architecture Visualizer & Sub-Graph Explorer
- **Feature Name:** Hierarchical Architecture Visualizer & Sub-Graph Explorer
- **Problem Being Solved:** As observed in Code0's `graph.png` (400 nodes, 1,151 edges, 2,340 hidden internal links), flat force-directed graphs become unreadable "hairballs" on real production systems, while `trace.png` mixes `*.test.ts` files into `ENTRY` nodes.
- **Target Users:** All Code0 users exploring mid-to-large repositories (50+ files or 3+ repos).
- **Proposed Solution:** Add layered architectural views (Entry/API → Domain/Service → Data/Infrastructure → Tests), click-to-isolate 1-hop/2-hop ego sub-graphs, automatic test-file filtering, and graceful non-HTTP entry-point detection (VS Code extensions, CLIs, workers).
- **How the Feature Works:** Classifies indexed files via AST heuristics (route decorators, `activate()`, CLI `bin`, DB clients, `*.test.*`/`*.spec.*`), replaces flat physics-only layout with a toggleable Dagre/ELK layered layout, and isolates neighborhood sub-graphs on node selection.
- **Expected Benefits:** Eliminates visual clutter, resolves the HTTP-500 failure mode on non-web repos observed in `chat.png`, and accelerates mental model formation.
- **Technical Feasibility:** High—pure frontend webview layout upgrade (`dist/webview/index.js`) plus lightweight AST role tagging in `dist/indexer.js`.
- **Implementation Complexity:** Medium.
- **Dependencies:** Tree-sitter AST metadata, graph rendering engine in Code0 webview.
- **Potential Limitations:** Unconventional project layouts without standard naming/decorators may require user-editable folder-to-layer overrides.

---

### 3. AI-Powered Guided Developer Onboarding Assistant
- **Feature Name:** AI-Powered Guided Developer Onboarding Assistant
- **Problem Being Solved:** New engineers spend weeks building mental models across multi-repo architectures and repeatedly interrupt senior engineers for Day-1 orientation.
- **Target Users:** Newly hired junior/senior engineers, interns, and teams rotating into unfamiliar services.
- **Proposed Solution:** An interactive "Repository Tour & First-PR Guide" inside Code0 that generates a role-tailored walkthrough of entry points, key features, local setup prerequisites, and safe starter areas backed by clickable file/graph citations.
- **How the Feature Works:** Combines `Functions` feature traces, top-connected `Code Graph` hubs, `Git Tree` active contributors/recent PRs, and `package.json`/Docker manifests to synthesize a 5-step interactive tour inside a dedicated onboarding drawer.
- **Expected Benefits:** Compresses time-to-first-PR and reduces senior engineer mentorship interruptions.
- **Technical Feasibility:** High—uses existing Code0 graph, feature trace, and chat provider APIs.
- **Implementation Complexity:** Medium.
- **Dependencies:** `Code Graph`, `Functions`, `Git Tree`, configured chat provider (`claude`, `codex`, `copilot`, `cursor-agent`, or OpenRouter).
- **Potential Limitations:** Tour quality degrades if a repository uses an unsupported language outside Code0's 8 Tree-sitter WASM parsers.

---

### 4. Intelligent Cross-Repo & Contract Dependency Mapping
- **Feature Name:** Intelligent Cross-Repo & Contract Dependency Mapping
- **Problem Being Solved:** Dashed "inferred service calls" in `Code Graph` currently require hovering node-by-node for evidence and do not differentiate REST endpoints, gRPC/Protobuf, Kafka/SQS queues, or shared npm/PyPI packages.
- **Target Users:** Microservice developers, staff/principal engineers, and platform teams.
- **Proposed Solution:** Typed, inspectable cross-repo edges showing exact transport protocol, contract schema link, producer/consumer direction, and matching AST evidence side-by-side.
- **How the Feature Works:** Extends `dist/indexer.js` extractors to recognize HTTP client calls (`fetch`, `axios`), Express/NestJS/FastAPI/Go routes, queue topics, and package manifests, linking producer/consumer pairs in Frigga's backend graph with confidence scores.
- **Expected Benefits:** Turns cross-service debugging from multi-window guesswork into deterministic contract tracing.
- **Technical Feasibility:** Medium-High—static URL matching is straightforward; dynamic URL templates require heuristic pattern matching.
- **Implementation Complexity:** High.
- **Dependencies:** Language-specific AST extractors in `dist/indexer.js`, Frigga cross-repo linker backend.
- **Potential Limitations:** Dynamic service discovery or runtime-injected base URLs require optional config mapping hints.

---

### 5. Semantic & Intent-Aware Code Search
- **Feature Name:** Semantic & Intent-Aware Code Search
- **Problem Being Solved:** Standard substring/regex search fails when developers know *what* behavior they are looking for (e.g., *"where are OAuth tokens refreshed after expiry?"*) rather than exact identifier names.
- **Target Users:** All developers navigating unfamiliar or cross-repository codebases.
- **Proposed Solution:** A hybrid search bar (`Cmd/Ctrl+Shift+K` inside Code0) combining local Tree-sitter symbol indexing, structural role tags, and optional local/org embeddings to rank matching functions and feature flows across local and uncloned repos.
- **How the Feature Works:** Indexes function signatures, comments, and enclosing feature names into an FTS5/vector hybrid index in `sql.js` + backend index, returning ranked results with graph context previews.
- **Expected Benefits:** Cuts file-discovery cycles and reduces irrelevant token consumption in AI chat prompts.
- **Technical Feasibility:** High—`sql.js` already ships in `frigga.code0`; FTS5 or lightweight embeddings integrate cleanly.
- **Implementation Complexity:** Medium-High.
- **Dependencies:** `dist/indexer.js`, `sql-wasm.wasm`, Frigga org index API.
- **Potential Limitations:** Local embedding generation on very large monorepos (100k+ files) must be throttled to protect laptop CPU/battery.

---

### 6. Pre-Merge Code Change Risk Predictor
- **Feature Name:** Pre-Merge Code Change Risk Predictor
- **Problem Being Solved:** Teams merge high-risk PRs into critical shared modules without realizing that a file has both high historical defect churn and high structural fan-in.
- **Target Users:** Senior engineers, PR reviewers, and Engineering Team Leads.
- **Proposed Solution:** Computes a transparent, explainable risk badge (`Low / Medium / High / Critical`) on staged Git changes and branches inside `Git Tree`, explaining the exact drivers (fan-in centrality, 90-day churn, author familiarity, missing tests).
- **How the Feature Works:** Combines `Git Tree` commit/blame history with `Code Graph` topological centrality and test-file proximity edges without black-box ML claims.
- **Expected Benefits:** Focuses senior review bandwidth on truly risky diffs rather than uniform line-by-line reading.
- **Technical Feasibility:** High—both Git history and Graph topology already exist locally inside Code0.
- **Implementation Complexity:** Medium.
- **Dependencies:** `Git Tree` plumbing layer, `Code Graph` metrics, `Tasks` plan summary.
- **Potential Limitations:** Newly created greenfield repositories lack historical Git churn signals, requiring fallback to structural centrality alone.

---

### 7. Team Developer Knowledge Graph & ADR Memory
- **Feature Name:** Team Developer Knowledge Graph & ADR Memory
- **Problem Being Solved:** Code0 v2.3.0's `code0.agents.diarySweep` saves up to 3 ephemeral takeaways per single-agent chat, leaving architectural rationale ("why we avoided Redis here") siloed and invisible to teammates.
- **Target Users:** Engineering teams, onboarding developers, and tech leads.
- **Proposed Solution:** Promotes verified agent diary notes and developer annotations into a shared, versioned **Architecture Decision & Context Graph** anchored to specific modules and commits.
- **How the Feature Works:** When an engineer approves a plan or resolves a subtle bug in Chat, Code0 drafts a lightweight ADR card (with secret redaction) linked to graph nodes; teammates see pinned architectural context directly when opening those files.
- **Expected Benefits:** Converts tribal knowledge into durable, zero-effort institutional memory.
- **Technical Feasibility:** High—builds directly on `code0.agents.diarySweep` and `dist/webview/memory.js`.
- **Implementation Complexity:** Medium.
- **Dependencies:** `memory.js` webview, Frigga org sync backend, secret-redaction filter.
- **Potential Limitations:** Requires lightweight curation/staleness detection (auto-flagging notes when anchored files change >40%) so notes do not rot.

---

### 8. AI Agent Activity, Diff & Verification Ledger
- **Feature Name:** AI Agent Activity, Diff & Verification Ledger
- **Problem Being Solved:** As Stack Overflow 2025 data shows (66% "almost right" frustration, 45% spending more time debugging AI code), developers lose trust when agents edit multiple files in `Auto` or `Coffee Mode` without a clear verification audit trail.
- **Target Users:** Developers using `claude`, `codex`, `copilot`, or `cursor-agent` inside Code0, plus tech leads auditing agent-authored PRs.
- **Proposed Solution:** A structured **Verification Ledger** panel alongside `Tasks` showing every file touched, AST symbols changed, commands/tests executed (pass/fail), token budget used, and a one-click "Rollback Turn" snapshot.
- **How the Feature Works:** Hooks into `dist/agent-tools-mcp.js` and `dist/cursor-guard-hook.js` to log tool invocations, capture Git tree pre-turn refs/stashes, and bind test exit codes to each completed subtask.
- **Expected Benefits:** Dramatically reduces the AI verification tax and makes autonomous `Coffee Mode` genuinely safe to leave unattended.
- **Technical Feasibility:** High—Code0 already controls the MCP tool bridge (`agent-tools-mcp.js`) and `Git Tree` plumbing.
- **Implementation Complexity:** Medium.
- **Dependencies:** `agent-tools-mcp.js`, `cursor-guard-hook.js`, `Tasks` webview, Git stash/diff layer.
- **Potential Limitations:** CLI agents invoked outside Code0's MCP tools (raw bash edits) require Git-diff watching fallback to capture every file mutation.

---

### 9. Living Architecture & Smart Documentation Generator
- **Feature Name:** Living Architecture & Smart Documentation Generator
- **Problem Being Solved:** Static READMEs and wiki diagrams drift rapidly out of date, misleading both new engineers and AI assistants.
- **Target Users:** Tech leads, maintainers, and onboarding teams.
- **Proposed Solution:** Generates deterministic Mermaid architecture/sequence diagrams and module summaries directly from the live `Code Graph` and `Functions` AST traces, alerting when a merged PR causes docs to drift.
- **How the Feature Works:** Uses AST-derived entry points and dependencies as the grounded skeleton (preventing LLM hallucinated files) and produces markdown/Mermaid diffs ready to commit via `Git Tree`.
- **Expected Benefits:** Keeps repository documentation synchronized with actual implementation with minimal manual effort.
- **Technical Feasibility:** High.
- **Implementation Complexity:** Low-Medium.
- **Dependencies:** `Code Graph`, `Functions`, `Git Tree`, local/OpenRouter LLM provider.
- **Potential Limitations:** Business "why" still requires human review; tool should never auto-commit without developer sign-off.

---

### 10. Repository Health & Architectural Drift Dashboard
- **Feature Name:** Repository Health & Architectural Drift Dashboard
- **Problem Being Solved:** Circular dependencies, orphan modules, oversized "god files," and layered boundary leaks accumulate silently across sprints.
- **Target Users:** Staff engineers, architects, and Engineering Team Leads.
- **Proposed Solution:** A dedicated health scorecard inside Code0 surfacing cycle count, coupling index, orphan modules, language parser coverage, and index freshness across all org repositories.
- **How the Feature Works:** Runs graph algorithms (Tarjan's strongly connected components for cycles, degree centrality for god-modules) over the existing `Code Graph` database.
- **Expected Benefits:** Gives teams measurable architectural hygiene signals without deploying separate heavy SaaS scanners.
- **Technical Feasibility:** High—standard graph theory over already-indexed SQLite edge tables.
- **Implementation Complexity:** Low-Medium.
- **Dependencies:** `sql.js` graph tables, `Code Graph` webview.
- **Potential Limitations:** Teams with legacy monorepos may initially face noisy cycle counts unless baseline thresholds/ignore rules are supported.

---

### 11. Intelligent Cross-Repo Bug & Stack-Trace Investigation
- **Feature Name:** Intelligent Cross-Repo Bug & Stack-Trace Investigation
- **Problem Being Solved:** When a stack trace or error log hits Slack/Sentry, developers manually jump between 3–4 service repos to reconstruct the failing call chain.
- **Target Users:** On-call engineers, SREs, and backend/full-stack developers.
- **Proposed Solution:** Paste a stack trace or connect Frigga's **Vörr AI** MCP telemetry into Code0 to automatically highlight the failing execution path across repositories on `Functions` and launch a root-cause hypothesis chat.
- **How the Feature Works:** Parses stack frames/endpoint URLs, resolves symbols across the org's cross-repo index, overlays recent commits from `Git Tree` (suspect regressions), and pre-populates Chat context.
- **Expected Benefits:** Cuts cross-service MTTR and bridges Code0 with Frigga Cloud Labs' observability suite (**Vörr / Shankh**).
- **Technical Feasibility:** Medium (static stack-trace mapping is high; live production log ingestion requires Vörr MCP integration).
- **Implementation Complexity:** High.
- **Dependencies:** Frigga **Vörr AI** MCP connector, `Functions`, `Git Tree`, `Chat`.
- **Potential Limitations:** Minified frontend stack traces require sourcemap access; teams not using Frigga observability must paste traces manually.

---

### 12. Cross-Service Contract & Schema Breaking-Change Analyzer
- **Feature Name:** Cross-Service Contract & Schema Breaking-Change Analyzer
- **Problem Being Solved:** Renaming or removing a JSON field in a backend DTO silently breaks uncloned frontend or consumer services until runtime/E2E failure.
- **Target Users:** API owners, backend engineers, and frontend/mobile teams.
- **Proposed Solution:** Detects schema/payload shape changes (TypeScript interfaces, Pydantic/Zod schemas, OpenAPI specs, Go structs) in local diffs and flags mismatched consumer expectations across connected org repositories.
- **How the Feature Works:** Extracts exported type ASTs and route response schemas in `dist/indexer.js`, compares `HEAD` vs. working tree, and checks cross-repo consumer references in Frigga's org graph.
- **Expected Benefits:** Catches cross-repo contract regressions inside the IDE before a PR is even opened.
- **Technical Feasibility:** Medium-High—very strong for TypeScript/Zod/OpenAPI; harder for untyped Python/JS dictionaries.
- **Implementation Complexity:** High.
- **Dependencies:** Tree-sitter AST type extractors, cross-repo schema registry on Code0 backend.
- **Potential Limitations:** Untyped dynamic languages cannot guarantee full field-level detection without OpenAPI/JSON-Schema annotations.

---

### 13. Structural Technical Debt & Churn Hotspot Detector
- **Feature Name:** Structural Technical Debt & Churn Hotspot Detector
- **Problem Being Solved:** Engineering teams struggle to prove *which* messy modules actually hurt velocity and deserve refactoring budget.
- **Target Users:** Engineering Team Leads, Staff Engineers, and Product Managers negotiating tech-debt capacity.
- **Proposed Solution:** Overlays a 90-day Git churn heatmap onto `Code Graph` so high-churn + high-coupling "red zone" hotspots stand out visually, paired with estimated downstream impact.
- **How the Feature Works:** Aggregates commit frequency & bug-fix commit keywords (`fix:`, `hotfix`, `revert`) from `Git Tree` and multiplies by graph centrality/LOC from `dist/indexer.js`.
- **Expected Benefits:** Replaces subjective refactoring debates with objective, repo-grounded evidence.
- **Technical Feasibility:** High.
- **Implementation Complexity:** Medium.
- **Dependencies:** `Git Tree` log parser, `Code Graph` metrics.
- **Potential Limitations:** Squash-merge workflows can mask granular churn unless PR file counts are preserved.

---

### 14. AI-Generated Refactoring & Modernization Roadmaps
- **Feature Name:** AI-Generated Refactoring & Modernization Roadmaps
- **Problem Being Solved:** Even after identifying a circular dependency or legacy god-module, developers hesitate to refactor because breaking the work into safe, incremental PRs is daunting.
- **Target Users:** Tech leads, senior engineers, and platform modernization teams.
- **Proposed Solution:** Converts selected hotspots or health issues into a multi-PR, dependency-ordered refactoring roadmap inside Code0 `Tasks`, where each phase preserves backward compatibility and includes verification steps.
- **How the Feature Works:** Analyzes topological sort order of the target sub-graph (leaf modules first, interfaces second, callers last) and feeds the dependency constraints to Code0's planner.
- **Expected Benefits:** Turns intimidating multi-month rewrites into safe, mergeable incremental milestones.
- **Technical Feasibility:** Medium-High.
- **Implementation Complexity:** Medium-High.
- **Dependencies:** `Code Graph`, `Tasks/Plan`, `ImpactLens` blast-radius engine.
- **Potential Limitations:** Complex runtime state migrations still require human architectural sign-off.

---

### 15. Personalized Developer Learning Paths
- **Feature Name:** Personalized Developer Learning Paths
- **Problem Being Solved:** Junior developers and senior lateral hires have completely different comprehension needs—yet current documentation treats everyone identically.
- **Target Users:** Interns, junior developers, engineering managers, and cross-team contributors.
- **Proposed Solution:** Generates adaptive micro-learning tracks inside Code0 based on the developer's assigned repo/task and proficiency mode (`Foundations`, `Architecture`, `Deep Dive`), tracking module mastery locally.
- **How the Feature Works:** Uses `Functions` traces and `Code Graph` entry paths to sequence curated code reading + mini comprehension checks without leaving VS Code.
- **Expected Benefits:** Accelerates junior confidence while avoiding patronizing explanations for senior engineers.
- **Technical Feasibility:** High.
- **Implementation Complexity:** Low-Medium.
- **Dependencies:** `Functions`, `Code Graph`, `Chat` provider.
- **Potential Limitations:** Requires thoughtful UX so learning prompts feel helpful rather than intrusive during urgent bug fixes.
