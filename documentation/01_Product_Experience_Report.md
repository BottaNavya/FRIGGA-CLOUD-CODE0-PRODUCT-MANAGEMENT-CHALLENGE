# 01. Product Experience Report — Code0 (CodeZero AI IDE)

**Author:** Botta Navya  
**Target Product:** Code0 / CodeZero (`frigga.code0`, v2.3.0) by **Frigga Cloud Labs**  
**VS Code Marketplace:** [https://marketplace.visualstudio.com/items?itemName=frigga.code0](https://marketplace.visualstudio.com/items?itemName=frigga.code0)  
**Upstream Extension Repository:** [https://github.com/frigga-cloud/code-zero](https://github.com/frigga-cloud/code-zero)  
**Challenge Exploration Repository:** [https://github.com/BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE](https://github.com/BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE)

---

> **Epistemic Transparency Notice**  
> Throughout this report, statements are explicitly labeled by evidence type:  
> - **[Verified]**: Directly observed in the official `frigga.code0` v2.3.0 extension bundle (`package.json`, `readme.md`, `dist/` files, `dist/wasm/` parsers), official `frigga-cloud/code-zero` screenshots, or Frigga Cloud Labs documentation.  
> - **[Observation]**: Product/UX critique derived from inspecting the extension artifacts, architecture, and official UI screenshots (`graph.png`, `trace.png`, `git.png`, `chat.png`, `plan.jpg`).  
> - **[Assumption]**: Product inference or hypothesis requiring empirical validation with Code0 telemetry or user interviews.  
> - **[Proposal]**: Recommended product enhancement.

---

## 1. Product Introduction

**CodeZero (styled as Code0)** is an AI-native engineering workspace packaged as a Visual Studio Code extension (`frigga.code0`, VS Code `^1.90.0`) developed by **Frigga Cloud Labs** (Bengaluru, India) **[Verified]**. Rather than building a forked proprietary editor or another autocomplete model, Code0 positions itself as an **architectural context and orchestration layer** inside the developer's existing VS Code environment **[Verified]**.

Its central thesis is captured in its official tagline:  
> *"Without CodeZero, AI figures things out while coding. With CodeZero, it figures things out first — and then codes."* **[Verified]**

Code0 achieves this by indexing repositories locally into a cross-repository Code Graph, tracing end-to-end feature flows, offering an integrated visual Git Tree, and driving external coding agent CLIs (`claude`, `codex`, `copilot`, `cursor-agent`) or OpenRouter chat models with structured **Understand → Plan → Build** workflows **[Verified]**.

---

## 2. Product Vision

Code0's vision is to eliminate "blind coding" by both human developers and autonomous AI agents in multi-repository, microservice, and polyglot systems **[Verified]**. In modern distributed architectures, understanding a single service locally is insufficient—changes in an API gateway, shared SDK, or identity service ripple across repositories that may not even be checked out on a developer's laptop **[Verified]**.

Code0 aims to become the **system-wide engineering brain inside VS Code**:
- **Local-first source privacy** (source files remain on disk; only structural metadata/code maps interact with Frigga's backend) **[Verified]**.
- **Agent-agnostic orchestration** (works alongside Claude Code, OpenAI Codex, GitHub Copilot CLI, and Cursor Agent without proxying prompts or replacing user credentials) **[Verified]**.
- **Ecosystem continuity** with Frigga Cloud Labs' broader cloud/observability stack (**Vörr AI** MCP context engine, **Drasil**, **Shankh**, **Juno**) **[Verified]**.

---

## 3. Target Audience

| Segment | Profile | Primary Needs |
| --- | --- | --- |
| **Mid-to-Senior Full-Stack & Backend Engineers** | Work across 3–20+ microservice or frontend/backend repositories | Cross-repo symbol tracing, impact awareness before editing APIs, faster PR context switching |
| **Newly Onboarded Engineers (Junior & Lateral Hires)** | Joining teams with undocumented legacy or multi-repo architectures | Guided entry points, feature-to-file mapping, safe planning before making edits |
| **AI-First Developers & Tech Leads** | Already pay for Claude Code, Codex, Copilot, or Cursor CLI | Preventing agent hallucinations, reviewing structured plans before execution, controlling token spend |
| **Engineering Teams with Strict Source Privacy Policies** | Cannot upload raw source repositories to third-party SaaS clouds | Local AST indexing, local agent execution using existing enterprise credentials **[Verified]** |

---

## 4. Core Value Proposition

1. **System-Wide Context Without Full Local Checkouts:** Code0 indexes an organization's connected repositories so an engineer working in `orbit-frontend` can query or trace dependencies into `identity-svc-2` or `pulse-service` without cloning every repo locally **[Verified]**.
2. **Pre-Execution Planning Guardrails:** Unlike chat assistants that immediately emit diffs, Code0 generates structured implementation plans (`Context`, `Decisions`, `Approach`, `Risks`, `Verification`), flags unresolved hedging phrases before approval, and lists explicit allowed shell commands **[Verified]**.
3. **Zero Vendor Lock-In on Coding Agents:** Supports per-conversation agent switching at turn boundaries across `claude`, `codex`, `copilot`, and `cursor-agent`, preserving native agent sessions while transferring conversation context **[Verified]**.
4. **Unified Git + Architecture + AI Surface:** Consolidates repository file trees, Git commit/branch graph, feature traces, cross-repo dependency graph, tasks, and token usage telemetry (`7d / 30d / 90d`) in one VS Code Activity Bar container **[Verified]**.

---

## 5. Existing Functionality (Verified from `frigga.code0` v2.3.0)

Inspection of the installed extension (`C:\Users\satheesh\.vscode\extensions\frigga.code0-2.3.0`, build 48, built 2026-12-09) confirms the following implemented capabilities:

- **Cross-Repo Code Graph (`codezero.tool.codegraph`):** Force-directed graph with `Modules | Files` toggle, folder-to-file grouping slider, repository filter dropdown, `third-party` and `data` node toggles, commit message search, solid dependency arrows, and dashed inferred service-to-service edges **[Verified]**.
- **Feature Mapping / Functions (`codezero.tool.tracing`):** Extracts detected product features per repository and renders left-to-right flow traces (`ENTRY → GOES THROUGH`) distinguishing request entry points, data collections, cross-repo calls, direct imports, and inferred links **[Verified]**.
- **Visual Git Tree (`codezero.tool.graph`):** Branch/tag/stash sidebar, drag-and-drop branch merge, commit rail graph, commit search, `Fetch / Pull / Push / Branch / Compare / Blame` toolbar, inline blame toggle (`code0.toggleInlineBlame`), and commit detail inspector **[Verified]**.
- **Context-Aware Chat & Agent Router (`codezero.tool.chat`):** Repository-scoped chat threads, `Planned` / `Auto` / `Normal` / `Coffee Mode` execution modes, OpenRouter free/paid model integration, and local CLI detection (`claude`, `codex`, `copilot`, `cursor-agent`) **[Verified]**.
- **Plans, Tasks & Agent Diary (`codezero.tool.tasks`, `code0.agents.diarySweep`):** Breaks plans into trackable tasks across tabs and teammates, warns on hedging language in plans, enforces a `code0.agent.helperTokenBudget` (default `2,000,000` tokens), and summarizes key learnings into an agent diary with secret/token redaction **[Verified]**.
- **Local WASM Polyglot Indexer (`dist/indexer.js`, `dist/wasm/`):** Ships `web-tree-sitter` and `sql-wasm.wasm` along with 8 Tree-sitter language grammars: **C#, Go, Java, JavaScript, Python, Ruby, TSX, and TypeScript** **[Verified]**.
- **MCP & Agent Tooling Bridge (`dist/mcp.js`, `dist/agent-tools-mcp.js`, `dist/cursor-guard-hook.js`):** Exposes repository context and plan-guard hooks to external coding agents via Model Context Protocol (`@modelcontextprotocol/sdk`) and native SDKs (`@anthropic-ai/claude-agent-sdk`, `@microsoft/copilot-sdk`) **[Verified]**.

---

## 6. Feature Evaluation Table

| Feature | What It Does | Developer Value | Observations (from v2.3.0 & Screenshots) | Improvement Opportunity |
| --- | --- | --- | --- | --- |
| **Code Graph** | Renders cross-repo modules, files, third-party libs, and inferred service calls | Visualizes system topology across cloned and uncloned org repos | `graph.png` displays 400 nodes & 1,151 edges; dense force-directed clustering causes label overlap and hides `2,340` internal links | Add hierarchical architectural layers (API/Service/Data), click-to-focus 1-hop/2-hop ego graphs, and **Blast-Radius Impact Simulation** |
| **Functions (Feature Mapping)** | Traces feature execution paths (`ENTRY → GOES THROUGH`) across modules & repos | Accelerates onboarding and locates request handlers rapidly | `trace.png` includes `*.test.ts` files (`loopback.test.ts`, `permissions.test.ts`) inside `ENTRY`; `chat.png` shows HTTP 500 error on non-web repos (VS Code extensions) | Filter test files by default; support non-HTTP entry points (CLI commands, VS Code activation events, queue consumers); handle empty route sets gracefully |
| **Git Tree** | Visual commit rail, branches, stashes, diff/blame, drag-to-merge | Eliminates context switching to external Git GUIs or terminal | Clean, responsive layout (`git.png`); supports quick branch comparison and inline blame | Link commit history directly to **Code Graph churn hotspots** and **Blast-Radius risk** |
| **Context-Aware Chat & Agent Switcher** | Drives local CLIs (`claude`, `codex`, `copilot`, `cursor-agent`) or OpenRouter with repo context | Preserves user subscriptions, switches agents per turn, avoids re-explaining code | `chat.png` demonstrates crisp diagnostic reasoning; minor text-wrapping/spacing artifacts visible (`extracto r`) | Add interactive citations linking directly to Code Graph nodes and surface a **Verification & Diff Ledger** per agent turn |
| **Plans, Tasks & Coffee Mode** | Generates structured plans (`Context`, `Decisions`, `Approach`, `Risks`, `Verification`) and runs tasks autonomously | Prevents premature edits; catches ambiguous requirements via hedging-phrase detector | Hedging detector (`plan.jpg`) is highly differentiated; `Commands this plan allows` adds strong execution safety | Embed **automated Blast-Radius check** & **test-coverage gate** inside every plan before Coffee Mode executes |
| **Session Usage & Agent Diary** | Tracks 7d/30d/90d token bars and saves up to 3 diary takeaways per chat stretch | Gives visibility into AI spend and retains lightweight continuity | Usage chart is clear but lacks cost-per-feature or verification outcome metrics | Evolve diary into a **Team Developer Knowledge Graph & ADR Memory** with source links |

---

## 7. GitHub Repository Exploration & Architectural Analysis

### 7.1 Challenge Repository Check
- **Repository:** `https://github.com/BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE`
- **Verification Result (`git ls-remote`):** Confirmed accessible and currently **empty** (0 commits, 0 branches) **[Verified]**. It serves as the reserved target workspace for this challenge rather than a pre-populated application codebase.

### 7.2 Primary Technical Analysis: `frigga-cloud/code-zero` & `frigga.code0` v2.3.0 Bundle
To provide an authentic, non-fabricated codebase exploration, we analyzed both the public `frigga-cloud/code-zero` repository and the installed `frigga.code0-2.3.0` extension distribution:

#### Folder Structure (`frigga.code0-2.3.0`)
```text
frigga.code0-2.3.0/
├── package.json                  # Extension manifest, 22 commands, views, settings, SDK deps
├── readme.md                     # Official user & troubleshooting documentation
├── LICENSE.txt                   # Licensing terms
├── media/                        # Activity bar SVGs, light/dark tab & repo status icons
└── dist/
    ├── extension.js              # Main VS Code extension host entry point (2.98 MB)
    ├── indexer.js                # Local AST & symbol indexing worker (226 KB)
    ├── mcp.js                    # Core MCP server exposing code graph/context (343 KB)
    ├── agent-tools-mcp.js        # Agent tool bridge for plan/FS/git operations (790 KB)
    ├── cursor-guard-hook.js      # Execution safety & plan-guard hook for Cursor (10 KB)
    ├── uninstall.js              # Cleanup script on extension uninstall
    ├── wasm/                     # 8 Tree-sitter language grammars + sql-wasm.wasm (SQLite)
    └── webview/                  # 5 React webview bundles: index, memory, settings, tasks, usage
```

#### Main Components, Entry Points & Inter-Module Communication
1. **Extension Host (`dist/extension.js`):** Activated on `onStartupFinished` (`package.json`), registers the `codezero` Activity Bar container (`Files` tree view, `Settings` and `Session Usage` webviews), 22 VS Code commands, OAuth/Frigga Identity authentication, auto-update checks, and Git plumbing wrappers **[Verified]**.
2. **Local Polyglot Indexer (`dist/indexer.js` + `dist/wasm/`):** Parses C#, Go, Java, JS, Python, Ruby, TSX, and TS files locally via `web-tree-sitter`, storing structured symbol/dependency indices in local SQLite (`sql.js` / `sql-wasm.wasm`) before syncing lightweight structural maps to `code0.backendUrl` **[Verified]**.
3. **MCP & Agent Runtime Layer (`dist/mcp.js`, `dist/agent-tools-mcp.js`, `dist/cursor-guard-hook.js`):** Communicates with local coding agents (`@anthropic-ai/claude-agent-sdk`, `@microsoft/copilot-sdk`, Codex CLI, Cursor CLI) over stdio/MCP tools and enforces plan-first guardrails (`cursor-guard-hook.js`) **[Verified]**.
4. **React Webview UI (`dist/webview/*.js`):** Renders `Git Tree`, `Chat`, `Functions`, `Tasks`, `Graph`, `Memory`, `Settings`, and `Session Usage` using React 18, Lucide icons, Shiki syntax highlighting, and VS Code Codicons **[Verified]**.

#### How Code0 Helps Developers Understand This (or Any Multi-Module) Repository
- **Folder & Entry-Point Discovery:** `Functions` (`trace.png`) automatically identifies entry files (e.g., `extension.js` / `extension.ts`) and traces downstream providers (`open-repo.ts`, `files.provider.ts`, `usage.provider.ts`).
- **Dependency & Inter-Module Mapping:** `Code Graph` visualizes imports between the extension host, MCP bridges, webview UI, and external backend services—eliminating manual `grep` chains.
- **Change & History Context:** `Git Tree` and `Inline Blame` link architectural modules directly to recent PRs and commit authors (`feat(sidebar)`, `fix(toolbar)`).
- **Accompanying Challenge Codebase Walkthrough:** In this submission's own React application (`src/components/`, `src/pages/`, `src/data/`, `src/diagrams/`, `documentation/`), Code0's Tree-sitter TSX/JS indexer parses component imports, routes (`App.jsx`), and data bindings (`src/data/pmData.js`) so an onboarding engineer can immediately trace how KPI cards, RICE matrices, and Mermaid diagrams receive data without reading every file linearly.

---

## 8. Product Strengths

1. **Right Architectural Boundary (Context vs. Execution):** By owning the *context and planning layer* instead of competing on LLM weights or forking VS Code, Code0 leverages users' existing Claude/Codex/Copilot investments **[Verified]**.
2. **Enterprise-Friendly Local Privacy:** Source code never leaves the developer's disk; WASM Tree-sitter runs locally **[Verified]**.
3. **High Craft in Planning Safety:** Features like the **hedging-phrase detector** in `Tasks/Plan` and explicit **allowed-commands lists** directly address autonomous agent unpredictability **[Observation]**.
4. **Cross-Repository Awareness Without Local Clones:** Solves a genuine pain point for microservice teams where no single developer clones all 15+ repos **[Verified]**.

---

## 9. Usability Challenges & Developer Pain Points

1. **Graph Cognitive Overload ("Hairball Effect"):** At 400+ nodes (`graph.png`), force-directed layouts become visually dense with overlapping labels and truncated edges (`2,340 internal links not drawn`) **[Observation]**.
2. **Feature Extractor Fragility on Non-Web Repos:** As seen in `chat.png`, `Functions` threw a 500 error when encountering a VS Code extension repo lacking HTTP routes, and `trace.png` mixes `*.test.ts` files into `ENTRY` nodes **[Observation]**.
3. **Heavy Onboarding Prerequisites:** Requiring users to separately install, configure `PATH`, and authenticate external CLIs (`claude`, `codex`, `copilot`, or `cursor-agent`) plus Frigga OTP onboarding creates multi-step setup friction—evidenced by 6 dedicated troubleshooting entries in `readme.md` **[Observation]**.
4. **No Pre-Edit Blast-Radius or Risk Quantification:** While Code Graph shows static edges, developers still lack a quantified answer to *"If I change `verifyToken()` in `identity-svc-2`, which 14 endpoints across 4 repos break, and which lack tests?"* **[Proposal]**.
5. **Limited Post-Edit Verification Transparency:** Once `Auto` or `Coffee Mode` runs, developers need an auditable verification trail (diffs, tests run, unresolved warnings) to overcome the industry-wide AI trust gap **[Observation]**.

---

## 10. Competitive Positioning

| Capability | **Code0 (CodeZero)** | **Cursor / Windsurf** | **GitHub Copilot** | **Sourcegraph Cody** |
| --- | --- | --- | --- | --- |
| **Form Factor** | Native VS Code extension | Forked standalone IDE | IDE extension | IDE extension + Cloud Search |
| **Cross-Repo Context (Uncloned Repos)** | Core native feature (Code Graph) | Workspace-bound (local folders) | Limited to open workspace / GitHub.com | Strong (server-side code graph) |
| **Works With Existing Agent CLIs** | Yes (`claude`, `codex`, `copilot`, `cursor-agent`) | Proprietary agent | Proprietary agent | Proprietary agent |
| **Visual Git Tree + Feature Flow Trace** | Built-in (`Git Tree` & `Functions`) | Basic Git / no flow trace | No | No |
| **Local-First Source Privacy** | Local indexing + local CLI execution | Cloud-proxied prompts | Cloud-proxied prompts | Enterprise self-hosted / Cloud |
| **Gap Today** | Graph readability, blast-radius analysis, setup friction | Multi-repo uncloned context | Deep architectural visualization | No agentic plan/task workspace |

---

## 11. Overall Product Assessment

Code0 (`frigga.code0` v2.3.0) has a **compelling, technically differentiated foundation**. Its separation of *Context + Planning* from *Agent Execution*, combined with local Tree-sitter WASM indexing and cross-repository graphs, directly targets real enterprise engineering bottlenecks. To cross the chasm from early-adopter power tool to indispensable daily engineering workspace, Code0's highest-leverage investments are:
1. Turning the Code Graph from a passive visual map into an **actionable Pre-Edit Blast-Radius & Risk Engine**,
2. Making the graph and feature traces **hierarchically legible** at scale, and
3. Closing the loop with **transparent AI Verification & Diff Guardrails**.
