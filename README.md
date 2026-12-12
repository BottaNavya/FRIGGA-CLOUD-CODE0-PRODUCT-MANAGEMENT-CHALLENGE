# Frigga Cloud Labs — Code0 (CodeZero) Product Management Challenge

**Candidate:** Botta Navya  
**Organisation:** Frigga Cloud Labs  
**Role:** Product Management Intern Assessment  
**Target Product:** Code0 / CodeZero AI IDE (`frigga.code0`, v2.3.0 inspected)

---

## Executive Overview

This repository contains the complete Product Management Challenge submission for **Code0 (CodeZero)**—an AI-native engineering workspace inside Visual Studio Code by Frigga Cloud Labs.

Key deliverables included:
1. **Product Experience Report** grounded in direct inspection of the `frigga.code0` v2.3.0 extension bundle (`package.json`, `dist/` entry points, 8 WASM Tree-sitter parsers, `sql-wasm.wasm`, and official `frigga-cloud/code-zero` screenshots).
2. **Developer Problem Research** across 13 core codebase-comprehension and AI-coding challenges backed by IEEE TSE (Xia et al., 2018), Stack Overflow 2025, DORA 2024–2025, and GitHub Octoverse.
3. **15 Product Improvement Opportunities** with RICE scoring (`Reach × Impact × Confidence / Effort`) and Impact vs. Effort prioritisation.
4. **3 Detailed Feature Proposals** + **Complete Implementation-Ready PRD** for **Code0 ImpactLens** (Pre-Edit Blast-Radius & Automated Change Impact Analyzer, **RICE: 722.5**).
5. **5 Mermaid Architecture & Workflow Diagrams** + **5 VS Code Dark+ UI Wireframes**.
6. **Interactive React + Vite + Tailwind Documentation Portal** (17 pages).
7. **15 Editable Markdown Documents** + **Consolidated Submission PDF** (`submission/FINAL_SUBMISSION.pdf`).

---

## Repository Structure

```text
├── README.md
├── package.json
├── src/
│   ├── components/            # Layout, MermaidDiagram renderer, UI primitives
│   ├── pages/                 # All 17 interactive documentation pages
│   ├── data/                  # Single-source-of-truth PM & RICE datasets
│   └── diagrams/              # Standalone .mmd Mermaid diagram sources
├── public/
│   ├── wireframes/            # 5 VS Code Dark+ SVG UI wireframes
│   └── assets/screenshots/    # Official CodeZero screenshots (frigga-cloud/code-zero)
├── documentation/             # 15 complete editable Markdown deliverables
├── assets/                    # Mirrored diagrams, wireframes & screenshots
├── scripts/                   # Automated consolidated PDF generator
└── submission/
    ├── FINAL_SUBMISSION.pdf
    ├── FINAL_SUBMISSION_CHECKLIST.md
    └── SUBMISSION_GUIDE.md
```

---

## Running the Documentation Website Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

### Regenerating the Consolidated Submission PDF

Requires Google Chrome or Microsoft Edge installed locally:

```bash
npm run generate:pdf
```

---

## Epistemic & Anti-Fabrication Policy

- **Verified Capabilities:** Directly observed in `frigga.code0` v2.3.0 (`package.json`, `readme.md`, `dist/`) and official `frigga-cloud/code-zero` screenshots.
- **Assumptions:** RICE cohort numbers, roadmap timelines, and KPI targets are explicitly labeled as `[Assumption]`.
- **Hands-On Reflection (`14_Code0_Usage_Reflection.md`):** Live interactive testing prompts, outputs, and personal screenshots are explicitly marked `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]` rather than fabricated.
