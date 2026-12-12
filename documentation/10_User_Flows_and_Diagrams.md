# 10. User Flows & System Diagrams

**Author:** Botta Navya  
**Feature:** `Code0 ImpactLens` (Blast-Radius & Automated Change Impact Analyzer)

---

## 1. End-to-End User Workflow Diagram

```mermaid
flowchart TD
    A[Developer Opens VS Code Workspace] --> B[Code0 Extension Activates & Loads sql.js Graph]
    B --> C{How Does User Trigger ImpactLens?}
    C -->|Editor Context Menu / CodeLens| D[Analyze Selected Symbol or File]
    C -->|Git Tree Panel| E[Scan Staged Changes]
    C -->|Chat Planned Mode| F[Agent Auto-Invokes MCP Tool]
    D --> G[Query Local 1-2 Hop AST Callers]
    E --> G
    F --> G
    G --> H[Query Code0 Backend for Cross-Repo Consumers]
    H --> I[Compute Deterministic Risk Score 0-100]
    I --> J[Render Focused Sub-Graph & Test Gap Warnings]
    J --> K{Risk Score >= 60?}
    K -->|Yes| L[Review Uncloned Consumers & Inject Into Plan]
    K -->|No| M[Proceed Directly With Edit / Commit]
    L --> N[Approve Plan & Execute via Claude / Codex / Copilot / Cursor]
    N --> O[Verify Impacted Tests & Stage Changes in Git Tree]
```

---

## 2. System Architecture Diagram

```mermaid
flowchart LR
    subgraph VSC["VS Code Extension Host (frigga.code0 v2.4+)"]
        EXT[extension.js\nCommands, CodeLens & Auth]
        IDX[indexer.js\nTree-sitter WASM + sql.js]
        MCP[agent-tools-mcp.js\ncode0_get_blast_radius]
        UI[React Webview\nImpactLens Canvas & Insights]
    end
    subgraph Local["Developer Machine (Local-First)"]
        FS[(Local Source Repo)]
        GIT[Git Plumbing\nStaged Diff & 90d Churn]
        AGENTS[Local Coding CLIs\nClaude / Codex / Copilot / Cursor]
    end
    subgraph Backend["Frigga Cloud Backend (code0.backendUrl)"]
        API[Cross-Repo Impact API\nPOST /impact/resolve]
        GRAPH[(Org Structural Graph\nSymbols, Routes & Inferred Calls)]
    end
    FS -->|Parsed Locally| IDX
    EXT <--> IDX
    EXT <--> GIT
    EXT <--> UI
    MCP <--> IDX
    AGENTS <--> MCP
    EXT -->|Symbol & Route Signatures Only| API
    API <--> GRAPH
```

---

## 3. Feature Interaction Flow (Sequence Diagram)

```mermaid
sequenceDiagram
    actor Dev as Developer
    participant Editor as VS Code Editor / Git Tree
    participant Ext as Extension Host
    participant Local as Local sql.js Engine
    participant Cloud as Code0 Backend API
    participant Plan as Code0 Plan & Agent

    Dev->>Editor: Trigger "Analyze Blast Radius" on verifySession()
    Editor->>Ext: Dispatch code0.analyzeBlastRadius(symbolId)
    Ext->>Editor: Open ImpactLens Panel (Skeleton State)
    par Local Graph & Git Churn
        Ext->>Local: BFS 2-Hop Reverse Edges + 90d Churn + Test Links
        Local-->>Ext: 4 Local Callers, 1 Uncovered Module (120ms)
    and Cross-Repo Consumer Query
        Ext->>Cloud: POST /api/v1/code0/impact/resolve
        Cloud-->>Ext: 3 Cross-Repo Consumers + Evidence (840ms)
    end
    Ext->>Ext: Compute Risk Score (78/100 High)
    Ext-->>Editor: Render Ego Sub-Graph, Risk Breakdown & Uncloned Snippets
    Dev->>Editor: Click "Create Contract-Safe Plan"
    Editor->>Plan: Seed Plan with Impacted Files & Required Tests
    Plan-->>Dev: Present Plan (Hedging Check Passed) for Approval
```

---

## 4. AI Processing & Plan-Guard Workflow

```mermaid
flowchart TD
    Q[Developer Submits Prompt in Code0 Chat] --> R[Planner Extracts Target Files & Symbols]
    R --> S[MCP Tool Call: code0_get_blast_radius]
    S --> T[Deterministic Engine Returns Consumers & Risk Score]
    T --> U{Ambiguous Cross-Repo Breaking Change?}
    U -->|Yes| V[Plan-Guard Hedging Detector Flags Unresolved Decision]
    V --> W[Prompt Developer to Confirm Compatibility Strategy]
    W --> X[LLM Synthesizes Step-by-Step Tasks + Test Checklist]
    U -->|No| X
    X --> Y[Show Allowed Shell Commands & Affected Repos]
    Y --> Z[Developer Approves Plan -> Agent Executes Turn]
```

---

## 5. Privacy-Preserving Data Flow Diagram

```mermaid
flowchart LR
    A[Raw Source Files on Disk] -->|WASM Tree-sitter AST Walk| B[Local Symbols & Call Edges]
    B --> C[(Local sql.js Index)]
    D[Git Commit History & Staged Diff] --> E[Modified Symbols & Churn Score]
    C --> F[Local Impact Traversal]
    E --> F
    C -->|Structural Metadata Only\nNo Raw Source Files| G[Frigga Org Code Map]
    G --> H[Cross-Repo Consumer Match]
    F --> I[Risk Score & Impact Aggregator]
    H --> I
    I --> J[ImpactLens Sub-Graph, Insights & Plan Context]
```
