# 12. Implementation Roadmap — Code0 ImpactLens

**Author:** Botta Navya  
**Planning Horizon:** 12-Week Phased Rollout *(Timeline & resource assignments are proposed PM estimates)*  
**Target Product:** Code0 (`frigga.code0` v2.4.0 – v2.5.0)

---

## Roadmap Summary

| Phase | Timeline *(Proposed)* | Primary Focus | Exit Gate |
| --- | --- | --- | --- |
| **Phase 1** | Weeks 1–2 | Research & Validation | Validated Risk Score weights & clickable prototype sign-off |
| **Phase 2** | Weeks 3–6 | MVP Development | Local + cross-repo traversal `<3s` & React ImpactLens UI |
| **Phase 3** | Weeks 7–8 | Integration & Testing | MCP Plan-Guard wired, offline fallback, `<0.5%` crash rate |
| **Phase 4** | Weeks 9–10 | Beta Launch | 20–50 partner teams live; ≥75% edge accuracy rating |
| **Phase 5** | Weeks 11–12 | Full Release | 8-language parity & VS Code Marketplace GA release |

---

## Detailed Phase Breakdown

### Phase 1: Research and Validation (Weeks 1–2)
- **Activities:**
  - Conduct 10–15 structured interviews with multi-repo developers using Code0.
  - Benchmark AST caller extraction accuracy across 5 representative TS/JS/Python open-source & internal repositories.
  - Calibrate the 4-factor Risk Score weights (Cross-Repo Consumers, Fan-In, 90-Day Churn, Test Gaps).
  - Usability-test the 5 VS Code Dark+ wireframes (`01`–`05`) with Junior, Senior, and Lead personas.
- **Deliverables:** User Validation Summary, Finalized Risk Formula Spec, Approved Figma/SVG Prototype.
- **Dependencies:** Access to representative multi-repo test fixtures and consenting beta developers.
- **Responsible Roles:** Product Manager, UX Researcher, Staff Software Engineer.
- **Risks & Mitigation:** *Risk:* Risk Score feels noisy on utility files (e.g., `logger.ts`). *Mitigation:* Add explicit utility/churn dampening or manual ignore tags.

### Phase 2: MVP Development (Weeks 3–6)
- **Activities:**
  - Extend `dist/indexer.js` & `sql-wasm.wasm` schema with reverse adjacency index (`edges`) and `test_links` classification (`*.test.*`, `*.spec.*`).
  - Implement 90-day Git churn aggregator over local `Git Tree` plumbing.
  - Build `POST /api/v1/code0/impact/resolve` endpoint on Code0 Backend (`code0.backendUrl`) for cross-repo consumer lookup.
  - Develop React webview components: Main Impact Dashboard, Sub-Graph Ego Canvas, Risk Card, and Uncloned Snippet Drawer.
  - Register `code0.analyzeBlastRadius` command and `Git Tree` `"Scan Staged Diff"` action.
- **Deliverables:** Working MVP extension build (`.vsix`), unit/integration test suite (`vitest`), backend cross-repo impact API.
- **Dependencies:** Existing WASM Tree-sitter grammars (`ts`, `tsx`, `js`, `python`) and Frigga backend index schema.
- **Responsible Roles:** Extension Engineer, Backend Graph Engineer, Frontend Webview Engineer.
- **Risks & Mitigation:** *Risk:* Sub-graph layout lags on >100 impacted nodes. *Mitigation:* Auto-cluster by folder/repo above 75 nodes.

### Phase 3: Integration and Testing (Weeks 7–8)
- **Activities:**
  - Expose `code0_get_blast_radius` inside `dist/agent-tools-mcp.js` and hook automatic invocation into Code0 `Planned` mode & `cursor-guard-hook.js`.
  - Implement offline / unauthenticated graceful fallback (`local sql.js` traversal only).
  - Run performance profiling (`≤1.5s` local, `≤3.0s` cloud), WCAG accessibility checks across Dark+/Light+ themes, and security/privacy packet audit.
- **Deliverables:** Feature-complete Release Candidate, QA Sign-Off Report, Privacy Verification Audit.
- **Dependencies:** Phase 2 MVP, MCP SDK compatibility with `claude`, `codex`, `copilot`, and `cursor-agent`.
- **Responsible Roles:** QA Engineer, AI/Agent Runtime Engineer, Security Reviewer.
- **Risks & Mitigation:** *Risk:* Agent CLI versions behave differently when calling MCP tools. *Mitigation:* Automated smoke test matrix across all 4 supported agent CLIs.

### Phase 4: Beta Launch (Weeks 9–10)
- **Activities:**
  - Enable `code0.impactLens.enabled` behind feature flag for 20–50 opt-in engineering teams.
  - Monitor p95 latency, backend timeouts, offline fallback frequency, and in-UI thumbs-up/down edge accuracy feedback.
  - Patch edge-extractor blind spots (e.g., barrel `index.ts` re-exports or FastAPI/NestJS route decorators).
- **Deliverables:** Beta Telemetry Review, Extractor Accuracy Patchset, Updated `readme.md` & Troubleshooting FAQ.
- **Dependencies:** Opt-in telemetry instrumentation (`FR-16`) and design-partner feedback loop.
- **Responsible Roles:** Product Manager, DevRel / Support Engineer, Backend Engineer.
- **Risks & Mitigation:** *Risk:* Stale cross-repo indices cause missed consumer alerts. *Mitigation:* Prominent `Indexed Xh ago` warnings + 1-click re-index CTA.

### Phase 5: Full Release (Weeks 11–12)
- **Activities:**
  - Expand AST caller parity to remaining 4 shipped WASM parsers (**Go, Java, C#, Ruby**).
  - Finalize documentation, demo video walkthrough, and Marketplace release notes.
  - Roll out `frigga.code0` v2.4.0/v2.5.0 General Availability to all VS Code Marketplace users.
- **Deliverables:** GA Marketplace Release, Public Changelog, Executive Post-Launch Review Plan.
- **Dependencies:** Phase 4 exit criteria met (`<0.5%` crash rate, `≤3.0s` p95 latency, `≥75%` positive accuracy).
- **Responsible Roles:** Product Manager, Full Engineering Squad, Product Marketing / Docs.
- **Risks & Mitigation:** *Risk:* Support ticket spike on custom corporate monorepo setups. *Mitigation:* Provide `code0.impactLens.excludePatterns` configuration and clear Output channel diagnostics.
