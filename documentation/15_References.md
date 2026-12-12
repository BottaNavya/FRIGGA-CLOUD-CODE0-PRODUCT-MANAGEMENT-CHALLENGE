# 15. References and Credible Sources

**Author:** Botta Navya  
**Note:** All external statistics, product capabilities, and empirical findings cited across this project map directly to the verified sources below.

---

## 1. Primary Product & Technical Artifacts (Code0 / Frigga Cloud Labs)

1. **CodeZero AI IDE (`frigga.code0`) — Visual Studio Code Marketplace**  
   [https://marketplace.visualstudio.com/items?itemName=frigga.code0](https://marketplace.visualstudio.com/items?itemName=frigga.code0)  
   *Used for:* Official product positioning, pricing ("Free"), supported workflows, and Marketplace metadata.

2. **Frigga Cloud Labs — Official Website & Engineering Blog**  
   [https://frigga.cloud](https://frigga.cloud)  
   *Used for:* Company background (Bengaluru, India), broader ecosystem context (**Vörr AI** MCP engine, **Shankh**, **Drasil**, **Juno**), and local-first architecture documentation.

3. **Official CodeZero Public GitHub Repository (`frigga-cloud/code-zero`)**  
   [https://github.com/frigga-cloud/code-zero](https://github.com/frigga-cloud/code-zero)  
   *Used for:* Official README documentation and UI screenshots (`graph.png`, `trace.png`, `git.png`, `chat.png`, `plan.jpg`).

4. **Installed VS Code Extension Package (`frigga.code0` v2.3.0, build 48, commit `ba85fc02`)**  
   Local path inspected: `~/.vscode/extensions/frigga.code0-2.3.0/package.json`, `readme.md`, `dist/`, and `dist/wasm/`.  
   *Used for:* Verified entry points (`extension.js`, `indexer.js`, `mcp.js`, `agent-tools-mcp.js`, `cursor-guard-hook.js`), 8 Tree-sitter WASM parsers, `sql.js`, 22 commands, views, and configuration settings.

5. **Challenge Exploration Repository (`BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE`)**  
   [https://github.com/BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE](https://github.com/BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE)  
   *Verification note:* Verified via `git ls-remote` as currently empty (0 commits/branches).

---

## 2. Empirical Software Engineering & Developer Productivity Research

6. **Xia, X., Bao, L., Lo, D., Xing, Z., Hassan, A. E., & Li, S. (2018).** *"Measuring Program Comprehension: A Large-Scale Field Study with Professionals."*  
   *IEEE Transactions on Software Engineering*, Vol. 44, Issue 10.  
   [https://ieeexplore.ieee.org/document/7997917](https://ieeexplore.ieee.org/document/7997917)  
   *Key verified finding:* Across 78 professional developers and 3,148 hours of monitored work, developers spend **~58% of their time on program comprehension** activities, with junior developers spending a significantly higher proportion than seniors.

7. **Stack Overflow Developer Survey (2024 & 2025 — AI Section)**  
   [https://survey.stackoverflow.co/2025/](https://survey.stackoverflow.co/2025/)  
   *Key verified findings:* AI tool adoption reached **84%** (up from 76% in 2024), trust in AI accuracy fell to **33%** (~3% high trust), **66%** cite *"AI solutions that are almost right, but not quite"* as their top frustration, and **45%** spend more time debugging AI-generated code than writing it from scratch.

8. **DORA (DevOps Research and Assessment) — Accelerate State of DevOps / AI-Assisted Software Development (2024–2025)**  
   [https://dora.dev/](https://dora.dev/)  
   *Key verified findings:* AI acts as an amplifier of existing organizational strengths and weaknesses; without strong architectural foundations, automated testing, and fast feedback, rapid AI code generation creates a verification tax that can strain software delivery stability.

9. **GitHub Octoverse Report (2024–2025)**  
   [https://github.blog/news-insights/octoverse/](https://github.blog/news-insights/octoverse/)  
   *Key verified findings:* Rapid growth of agentic developer workflows and shift toward strictly typed languages (TypeScript) to improve AI output reliability and reduce runtime errors.

---

## 3. Methodologies, Frameworks & Design Standards

10. **Intercom RICE Prioritisation Framework (Sean McBride)**  
    [https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/)  
    *Used for:* Reach × Impact × Confidence / Effort quantitative scoring model.

11. **Mermaid.js Diagramming Specification**  
    [https://mermaid.js.org/](https://mermaid.js.org/)  
    *Used for:* Flowcharts, Sequence Diagrams, Architecture & Data Flow specifications.

12. **Visual Studio Code Extension UX Guidelines**  
    [https://code.visualstudio.com/api/ux-guidelines/overview](https://code.visualstudio.com/api/ux-guidelines/overview)  
    *Used for:* Activity Bar, Tree View, Webview, and Dark+/Light+ accessibility alignment in wireframes.
