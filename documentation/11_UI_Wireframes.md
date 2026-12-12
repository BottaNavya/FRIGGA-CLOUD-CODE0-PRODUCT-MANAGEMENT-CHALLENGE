# 11. UI/UX Wireframes — Code0 ImpactLens

**Author:** Botta Navya  
**Design System:** VS Code Dark+ Native Palette (`#1e1e1e` editor surface, `#252526` sidebar, `#007acc` / `#3b82f6` primary accent, `#f59e0b` warning/inferred, `#ef4444` high-risk, `#22c55e` verified).  
**Wireframe Assets Directory:** `public/wireframes/` & `assets/wireframes/`

---

## Screen Inventory (5 Core Screens)

### Screen 1: Main ImpactLens Feature Dashboard (`01_main_impact_dashboard.svg`)
- **Purpose:** Primary entry surface inside the `CodeZero` Activity Bar workspace after triggering `Analyze Blast Radius` or `Scan Staged Changes`.
- **Key Elements:**
  - VS Code Activity Bar & `CodeZero` Tools Strip (`Git Tree`, `Chat`, `Functions`, `Tasks`, `Graph`, **ImpactLens**).
  - Left `Files` multi-repo tree highlighting the active repo (`orbit-backend`) and affected uncloned repos (`pulse-service`, `orbit-frontend`, `Harbor-Accounts-Hub`).
  - Header search bar & target symbol badge (`verifySession() · src/auth/token.ts:42`).
  - Top KPI Summary Cards: **Risk Score `78/100 (High)`**, **Local Callers `4`**, **Cross-Repo Consumers `3`**, **Uncovered Modules `1`**.
  - Primary CTA buttons: **`Create Contract-Safe Plan`**, **`Open Sub-Graph`**, **`Copy PR Brief`**.
- **PRD Alignment:** `FR-01`, `FR-02`, `FR-05`, `FR-15`.

### Screen 2: Repository Architecture Overview (`02_repo_architecture_overview.svg`)
- **Purpose:** Resolves the 400-node force-directed hairball (`graph.png`) and test-entry pollution (`trace.png`) via clean layered tiers.
- **Key Elements:**
  - Layout switcher: **`Layered Architecture`** (active) | `Force Cluster` | `Ego Focus`.
  - Tier Swimlanes: **Entry / API Layer** → **Domain / Service Layer** → **Data / Infrastructure Layer**.
  - Filter bar: `Exclude Tests (Active)`, `Repository Dropdown`, `Edge Type (Explicit / Inferred)`.
  - Collapsed module cards displaying connection badges, entry-point tags (`HTTP`, `CLI`, `Ext`, `Worker`), and index freshness (`Indexed 2h ago`).
- **PRD Alignment:** Proposal #2 + `FR-08`, `FR-12`, `FR-13`.

### Screen 3: Interactive Dependency & Blast-Radius Visualization (`03_interactive_dependency_viz.svg`)
- **Purpose:** Focused left-to-right ego graph centered strictly on the modified target symbol and its Hop-1, Hop-2, and Cross-Repo dependents.
- **Key Elements:**
  - Toolbar: Hop Depth selector (`1 Hop` | `2 Hops` | `3 Hops`), Edge Filter (`All` | `AST Verified` | `Inferred HTTP`), `Reset View`.
  - Color-coded Tier Columns: **Target Symbol** (blue ring) → **Hop-1 Direct Callers** → **Hop-2 Transitive** → **Cross-Repo Consumers** (amber dashed arrows).
  - Hover/Click Evidence Popover showing exact import line or inferred endpoint evidence (`/api/v1/session/verify`) + accuracy feedback buttons (`Helpful` / `False Positive`).
- **PRD Alignment:** `FR-03`, `FR-04`, `FR-06`, `FR-07`, `FR-12`, `FR-16`.

### Screen 4: AI Insights & Plan-Guard Panel (`04_ai_insights_panel.svg`)
- **Purpose:** Bridges deterministic blast-radius metrics into Code0's `Planned` and `Coffee Mode` agent orchestration.
- **Key Elements:**
  - Explainable Risk Breakdown Bars: Cross-Repo Consumers (`35%`), Fan-In Centrality (`25%`), 90-Day Git Churn (`20%`), Test Coverage Gap (`20%`).
  - Uncloned Consumer Preview Card: Read-only snippet from `pulse-service/src/middleware/auth.ts` without cloning locally.
  - Missing Test Warning Banner: Highlights `pulse-service` endpoint with zero linked test coverage.
  - Pre-Populated Plan Preview (`Context`, `Decisions`, `Risks`, `Allowed Commands`) with hedging-phrase status (`0 unresolved decisions`) and **`Approve & Execute Plan`** CTA.
- **PRD Alignment:** `FR-05`, `FR-08`, `FR-09`, `FR-11`.

### Screen 5: Detailed Module Exploration Screen (`05_module_detail_explorer.svg`)
- **Purpose:** Deep-dive inspector for an individual module/file selected from the dashboard or graph.
- **Key Elements:**
  - Breadcrumbs: `orbit-backend > src > auth > token.ts`.
  - Exported Symbols Table with inline Impact badges (`verifySession — Risk 78`, `issueRefresh — Risk 34`, `hashSecret — Risk 12`).
  - 90-Day Git Churn & Author Ownership Strip (linked to `Git Tree` / `Inline Blame`).
  - Downstream Callers & Linked Test Matrix showing pass/coverage status (`token.test.ts ✓`, `pulse-service (missing) ⚠`).
- **PRD Alignment:** `FR-03`, `FR-08`, `FR-10`.
