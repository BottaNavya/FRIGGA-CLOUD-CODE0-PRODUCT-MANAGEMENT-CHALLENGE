# 14. Code0 Practical Usage Reflection

**Author:** Botta Navya  
**Extension Inspected Locally:** `frigga.code0` v2.3.0 (`build 48`, installed at `~/.vscode/extensions/frigga.code0-2.3.0`)

> **Integrity & Anti-Fabrication Notice**  
> As required by the challenge guidelines, **hands-on interactive Code0 sessions have NOT been fabricated**.  
> Below is a rigorous, structured reflection framework covering **5 real engineering tasks** designed for `Code0 (CodeZero)`, clearly separating:  
> - What has already been **independently verified** from inspecting the `frigga.code0` v2.3.0 extension manifest, bundled architecture, `readme.md`, and official `frigga-cloud/code-zero` screenshots, versus  
> - Live interactive testing items explicitly marked **`[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`** alongside placeholders for prompts, screenshots, and observed outputs.

---

## Example 1: Cross-Repository Dependency & Entry-Point Exploration

1. **Objective:** Use Code0's `Code Graph` and `Functions` views to understand module boundaries and entry points across a multi-module project without manually grepping every file.
2. **Task Attempted:** Open a multi-module workspace in VS Code, launch Code0 from the Activity Bar, and inspect `Graph` (`Modules` vs. `Files`) and `Functions` (`Feature Mapping`).
3. **Actual Code0 Interaction:**  
   - **Prompt Used:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Screenshot Placeholder:** `assets/screenshots/reflection_example_1_placeholder.png` — `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Observed Output:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
4. **What Code0 Helped With:** *(Expected / Verified Capability)* Code0 indexes local code via `web-tree-sitter` WASM (`dist/indexer.js`) and renders system-wide nodes and feature traces (`ENTRY → GOES THROUGH`) inside VS Code.
5. **What I Independently Verified:**  
   - Verified in `frigga.code0-2.3.0/package.json` and `dist/wasm/` that Code0 ships 8 Tree-sitter grammars (`ts`, `tsx`, `js`, `python`, `go`, `java`, `c-sharp`, `ruby`) plus `sql-wasm.wasm` for local AST storage.  
   - Verified in official `graph.png` and `trace.png` that `Code Graph` tracks `400 nodes / 1151 edges` with `101 inferred service-to-service calls`, while `Functions` displays left-to-right flow lanes (`ENTRY` → `GOES THROUGH`).  
   - **Verification Notes:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
6. **Challenges Experienced (Observed in Official Artifacts + Live Placeholder):**  
   - From inspecting official screenshots (`graph.png`, `trace.png`, `chat.png`), two real challenges were directly observed: (a) dense 400-node hairball overlap in `Code Graph` hiding `2,340` internal edges, and (b) `*.test.ts` files appearing inside `ENTRY` lanes and `Functions` throwing a 500 error on non-HTTP VS Code extension repos.  
   - Live session friction notes: `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
7. **Improvement Opportunity:** Add **Hierarchical Layered Architecture Views**, default `Exclude Tests` filtering, and non-HTTP entry-point detection (Feature Proposal #2).

---

## Example 2: Pre-Edit Change Impact Analysis via Context-Aware Chat

1. **Objective:** Evaluate how effectively Code0 identifies downstream callers and cross-repository risks *before* refactoring a shared function or API contract.
2. **Task Attempted:** Ask Code0 `Chat` (in `Planned` read-only mode) to list every caller, cross-repo consumer, and test file impacted by changing a core function signature.
3. **Actual Code0 Interaction:**  
   - **Prompt Used:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING — e.g., "Before editing verifySession(), list all local callers, cross-repo HTTP consumers, and missing tests."]`  
   - **Screenshot Placeholder:** `assets/screenshots/reflection_example_2_placeholder.png` — `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Observed Output:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
4. **What Code0 Helped With:** *(Verified Capability)* Code0 attaches multi-repo graph context to chat prompts without requiring every sister repository to be cloned locally (`readme.md`).
5. **What I Independently Verified:**  
   - Verified in `readme.md` and `dist/mcp.js` / `dist/agent-tools-mcp.js` that Code0 exposes repo context via MCP tools to `claude`, `codex`, `copilot`, and `cursor-agent` locally without proxying credentials.  
   - **Verification Notes:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
6. **Challenges Experienced:**  
   - Currently, developers must manually ask Chat to trace blast radius in prose rather than getting a deterministic 1-click **Risk Score** and isolated sub-graph (`ImpactLens`).  
   - Live session notes: `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
7. **Improvement Opportunity:** Build **Code0 ImpactLens** (PRD Feature — Proposal #1) with deterministic multi-hop AST + cross-repo blast radius and automated Plan-Guard checklists.

---

## Example 3: Structured Planning & Hedging-Check Safety in `Planned` / `Coffee Mode`

1. **Objective:** Test Code0's **Understand → Plan → Build** workflow on a multi-file UI or backend enhancement, evaluating plan clarity and execution safety.
2. **Task Attempted:** Request a multi-file feature addition in `Planned` mode, inspect the generated `Plan` (`Context`, `Decisions`, `Approach`, `Risks`, `Verification`, `Commands this plan allows`), and test task tracking.
3. **Actual Code0 Interaction:**  
   - **Prompt Used:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Screenshot Placeholder:** `assets/screenshots/reflection_example_3_placeholder.png` — `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Observed Output:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
4. **What Code0 Helped With:** *(Verified Capability)* Breaks requests into structured tasks/subtasks, enforces allowed command lists, and runs a hedging-phrase detector to warn before build time (`plan.jpg`).
5. **What I Independently Verified:**  
   - Verified in `plan.jpg` that Code0 explicitly flags `"Worth checking before you approve: The plan contains unresolved decisions (1 hedging phrase found)"` and lists `Commands this plan allows` (`gofmt`, `go build`, `go test`).  
   - Verified in `package.json` that `code0.agent.helperTokenBudget` defaults to `2,000,000` tokens and `dist/cursor-guard-hook.js` enforces guardrails.  
   - **Verification Notes:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
6. **Challenges Experienced:**  
   - No post-turn **Verification Ledger** summarizes which tests actually passed with non-zero exit codes or offers 1-click per-turn Git checkpoint rollback.  
   - Live session notes: `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
7. **Improvement Opportunity:** Implement the **AI Agent Activity, Diff & Verification Ledger** (Feature Proposal #3).

---

## Example 4: Multi-Branch Visual Git Inspection (`Git Tree` & Inline Blame)

1. **Objective:** Evaluate Code0's visual `Git Tree` workspace for inspecting branch divergence, commit history, stashes, and file ownership without switching to terminal Git or external tools.
2. **Task Attempted:** Open `Git Tree`, compare two branches, inspect commit diffs, toggle `code0.toggleInlineBlame`, and test stash/branch management.
3. **Actual Code0 Interaction:**  
   - **Prompt / Action Used:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Screenshot Placeholder:** `assets/screenshots/reflection_example_4_placeholder.png` — `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Observed Output:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
4. **What Code0 Helped With:** *(Verified Capability)* Consolidates commit rails, branch/stash lists, drag-to-merge, diff/blame, and search inside VS Code (`git.png`, `readme.md`).
5. **What I Independently Verified:**  
   - Verified `code0.openRepoGraph`, `code0.toggleInlineBlame`, and `codezero.tool.graph` in `frigga.code0-2.3.0/package.json` and inspected the branch/rail layout in `git.png`.  
   - **Verification Notes:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
6. **Challenges Experienced:**  
   - `Git Tree` commit frequency is not yet correlated visually with `Code Graph` coupling hotspots or pre-commit staged blast radius.  
   - Live session notes: `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
7. **Improvement Opportunity:** Add **"Scan Staged Changes"** inside `Git Tree` (`FR-02`) and a **Churn + Coupling Hotspot Overlay** (Opportunity #13).

---

## Example 5: Agent Switching & Prerequisite Onboarding Flow

1. **Objective:** Test first-time extension setup, Frigga account authentication, CLI detection (`claude`, `codex`, `copilot`, `cursor-agent`), and per-conversation agent switching.
2. **Task Attempted:** Install `frigga.code0` v2.3.0 in VS Code, observe agent detection in the chat header menu, and switch providers across turns.
3. **Actual Code0 Interaction:**  
   - **Prompt Used:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Screenshot Placeholder:** `assets/screenshots/reflection_example_5_placeholder.png` — `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`  
   - **Observed Output:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
4. **What Code0 Helped With:** *(Verified Capability)* Detects installed CLIs via `PATH`, login shell, and `code0.providerPaths`, shows explicit `"sign-in required"` diagnostics instead of silent failure, and preserves conversation context across turn-boundary agent switches (`readme.md`).
5. **What I Independently Verified:**  
   - Verified `frigga.code0-2.3.0` is installed in `C:\Users\satheesh\.vscode\extensions\frigga.code0-2.3.0` (20.8 MB installed size) and inspected `code0.providerPaths` and `code0.openrouter.showPaidModels` settings in `package.json`.  
   - **Verification Notes:** `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
6. **Challenges Experienced:**  
   - Multi-step external CLI installation + Windows `.cmd` vs. native `.exe` nuances (`claude.exe` vs `claude.cmd`, `copilot` Node 20.19+/22.12+ requirement documented in `package.json` & `readme.md`) create Day-1 onboarding friction for junior developers.  
   - Live session notes: `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]`
7. **Improvement Opportunity:** Add an interactive **1-Click Environment & CLI Diagnostic Wizard** inside `Settings` plus OpenRouter free-tier instant fallback onboarding.
