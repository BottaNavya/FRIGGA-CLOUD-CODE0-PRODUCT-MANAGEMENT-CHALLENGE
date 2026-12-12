# 07. Feature Proposal 3: AI Agent Activity, Diff & Verification Ledger

**Priority:** P0 Strategic (**RICE: 544.0**)  
**Author:** Botta Navya

---

## 1. Feature Title
**AI Agent Verification Ledger & Pre-Merge Diff Guardrails**

## 2. Executive Summary
While Code0 empowers developers to delegate multi-step plans to `claude`, `codex`, `copilot`, and `cursor-agent` (including unattended **Coffee Mode**), industry research reveals a massive trust bottleneck: **66% of developers** say AI solutions are *"almost right, but not quite"*, and **45%** spend more time debugging AI code than writing it (Stack Overflow, 2025). This proposal introduces an auditable **Verification Ledger** inside Code0 that records every agent turn's file mutations, AST symbol changes, test/lint command outcomes, and token spend—paired with 1-click per-turn rollback.

## 3. Problem Statement
When an AI agent executes a multi-task plan across several files—especially in `Auto` or `Coffee Mode`—developers lack a concise, trustworthy verification summary proving what changed, what was actually tested, and how to cleanly undo a flawed agent turn.

## 4. Existing Developer Pain Points
- Developers must manually inspect large raw `git diff` outputs or re-read terminal logs to verify agent claims ("All tests pass!").
- `Coffee Mode` (`readme.md`) invites unattended execution, increasing anxiety over silent regressions or partial edits.
- Switching agents mid-conversation (`claude` → `codex`) makes it hard to track which agent modified which module and at what token cost.
- Existing `Session Usage` tracks total daily tokens (`92k tokens over 7 days`), not verification outcomes or per-task efficiency.

## 5. Target Personas
- **Senior Software Engineer:** Reviews AI-generated changes rapidly via verified test/symbol badges before committing.
- **Junior Software Developer:** Avoids accidentally committing broken or untested AI-generated code.
- **Engineering Team Lead:** Gains confidence that AI-assisted velocity isn't inflating team defect rates.

## 6. Proposed Solution
Build a **Verification Ledger** tab/drawer attached to Code0 `Tasks` and `Chat`:
- Automatically creates a lightweight local Git checkpoint ref (`refs/code0/checkpoints/<turn-id>`) before an agent edits files.
- Logs every MCP/tool call (`dist/agent-tools-mcp.js`) and file diff per turn.
- Executes or parses verification checks (`typecheck`, `test`, `lint` from allowed plan commands) and labels each task `Verified Pass`, `Unverified (No Tests Run)`, or `Failed Check`.
- Provides 1-click **Revert Turn** or **Accept & Stage** in `Git Tree`.

## 7. Core Functionalities
1. **Pre-Turn Git Checkpoint Snapshots:** Non-destructive shadow refs allowing instant rollback without polluting commit history.
2. **Per-Turn Mutation & AST Diff Summary:** Lists files added/modified/deleted and exact functions/classes altered.
3. **Automated Verification Badges:** Links terminal test/build exit codes directly to each plan subtask.
4. **Cross-Agent Provenance:** Tags every change with the agent CLI (`claude`, `codex`, `copilot`, `cursor-agent`), model, and turn token usage.
5. **Coffee Mode Safety Circuit Breaker:** Automatically pauses `Coffee Mode` if a verification check fails twice or modifies files outside the approved plan scope.

## 8. User Workflow
Approve Plan → Enable `Planned` or `Coffee Mode` → Code0 creates shadow checkpoint → Agent edits files & runs tests → Verification Ledger displays green `Verified` or amber `Out-of-Scope / Failed` badge → User clicks **Stage Verified Changes** or **Rollback Turn**.

## 9. User Journey
1. Engineer approves a 4-task plan for refactoring `usage.provider.ts` and clicks `Coffee Mode`.
2. Agent completes Tasks 1–2 cleanly (unit tests pass, green badges).
3. On Task 3, agent edits an unapproved file and `tsc --noEmit` fails.
4. **Circuit Breaker** pauses execution, highlights the failing compiler error and out-of-plan file in the Verification Ledger, and offers **Rollback Task 3** or **Ask Agent to Fix**.

## 10. Technical Architecture
- **Agent Tool Hooks (`dist/agent-tools-mcp.js`, `dist/cursor-guard-hook.js`):** Intercept file write and command execution events with structured metadata (exit codes, stdout tail, touched paths).
- **Git Checkpoint Manager (`dist/extension.js`):** Uses `git stash create` / `git update-ref` to store non-intrusive workspace snapshots per turn.
- **Ledger Persistence (local `sql.js`):** Stores turn records, diffs, command results, and token counts locally—respecting Code0's local-first privacy architecture.
- **Webview Component (`dist/webview/tasks.js` & `usage.js`):** Renders the Verification Ledger timeline and Turn Rollback actions.

## 11. AI Integration Requirements
- Zero reliance on LLM self-reporting for verification status—pass/fail badges must come strictly from real OS process exit codes and Git diffs.
- Optional AI "Diff Explanation" summary strictly grounded in the captured `git diff` patch.

## 12. Data Requirements
- Local SQLite tables: `agent_turns(id, session_id, agent_cli, model, tokens_in, tokens_out, checkpoint_sha, status)`, `turn_file_changes`, `turn_checks(command, exit_code, duration_ms)`.

## 13. Dependencies
- `dist/agent-tools-mcp.js` and `dist/cursor-guard-hook.js`.
- `Git Tree` plumbing utilities.
- `Tasks` and `Session Usage` webviews.

## 14. Technical Feasibility
**High.** Code0 already wraps Git commands, intercepts Cursor guard hooks, enforces `helperTokenBudget`, and executes plans via `agent-tools-mcp.js`.

## 15. Risks and Limitations
- **External Terminal Edits:** If a user manually edits files simultaneously while an agent runs, checkpoint diffs may mix human and agent changes; mitigated by warning when dirty concurrent edits occur.
- **Long Test Suites:** Running full E2E tests on every turn slows workflow; mitigated by running targeted unit/typecheck commands mapped to impacted files.

## 16. Expected Benefits
- Directly cuts the 45% AI debugging overhead cited in industry surveys.
- Builds developer trust in autonomous `Coffee Mode` workflows.
- Differentiates Code0 as the most disciplined, enterprise-ready agent orchestrator in VS Code.

## 17. Success Metrics *(Proposed Targets Marked as Assumptions)*
- **Verification Coverage:** % of agent-completed plans with ≥1 passing build/test check *(Target assumption: ≥75%)*.
- **Coffee Mode Completion Without Manual Rollback:** *(Target assumption: ≥80% of approved multi-task runs)*.
- **Rollback Recovery Time:** Under 3 seconds to restore clean pre-turn workspace state.

## 18. MVP Scope
- Pre-turn Git shadow checkpoints + 1-click Turn Rollback.
- File & command exit-code ledger per turn in `Tasks` panel.
- Out-of-plan file edit warning & Coffee Mode pause trigger.

## 19. Future Enhancements
- Exportable "AI Verification Receipt" attached automatically to GitHub Pull Request descriptions.
- Team-level audit analytics comparing agent reliability across `claude`, `codex`, `copilot`, and `cursor-agent`.
