import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'documentation');
const WIREFRAMES_DIR = path.join(ROOT, 'public', 'wireframes');
const OUTPUT_PDF = path.join(ROOT, 'submission', 'FINAL_SUBMISSION.pdf');

const BROWSER_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findBrowser() {
  for (const p of BROWSER_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome or Edge executable for PDF generation.');
}

const DOC_FILES = [
  { file: '01_Product_Experience_Report.md', title: '1. Product Experience Report' },
  { file: '02_Developer_Problem_Research.md', title: '2. Developer Problem Research' },
  { file: '03_Product_Improvement_Opportunities.md', title: '3. Product Improvement Opportunities (15)' },
  { file: '04_Feature_Prioritisation.md', title: '4. Feature Prioritisation & RICE Matrix' },
  { file: '05_Feature_Proposal_1.md', title: '5. Feature Proposal 1: Code0 ImpactLens' },
  { file: '06_Feature_Proposal_2.md', title: '6. Feature Proposal 2: Hierarchical Architecture Visualizer' },
  { file: '07_Feature_Proposal_3.md', title: '7. Feature Proposal 3: AI Agent Verification Ledger' },
  { file: '08_Complete_PRD.md', title: '8. Complete PRD — Code0 ImpactLens' },
  { file: '09_User_Personas_and_Stories.md', title: '9. User Personas & User Stories' },
  { file: '10_User_Flows_and_Diagrams.md', title: '10. User Workflows & System Diagrams' },
  { file: '11_UI_Wireframes.md', title: '11. UI/UX Wireframes' },
  { file: '12_Implementation_Roadmap.md', title: '12. Implementation Roadmap' },
  { file: '13_Success_Metrics.md', title: '13. Success Metrics & KPIs' },
  { file: '14_Code0_Usage_Reflection.md', title: '14. Code0 Practical Usage Reflection' },
  { file: '15_References.md', title: '15. References & Credible Sources' },
];

function renderMarkdownWithMermaid(mdText) {
  const blocks = [];
  const withTokens = mdText.replace(/```mermaid\r?\n([\s\S]*?)```/g, (_, code) => {
    const b64 = Buffer.from(code.trim(), 'utf8').toString('base64');
    const idx = blocks.length;
    blocks.push(`<div class="mermaid-block"><div class="mermaid" data-b64="${b64}"></div></div>`);
    return `\n\nMERMAID_PLACEHOLDER_${idx}_TOKEN\n\n`;
  });
  let html = marked.parse(withTokens, { gfm: true, breaks: false });
  blocks.forEach((blockHtml, idx) => {
    html = html.replace(`<p>MERMAID_PLACEHOLDER_${idx}_TOKEN</p>`, blockHtml);
    html = html.replace(`MERMAID_PLACEHOLDER_${idx}_TOKEN`, blockHtml);
  });
  return html;
}

function buildWireframesHtml() {
  const files = fs
    .readdirSync(WIREFRAMES_DIR)
    .filter((f) => f.endsWith('.svg'))
    .sort();

  return files
    .map((f) => {
      const svgContent = fs.readFileSync(path.join(WIREFRAMES_DIR, f), 'utf8');
      const label = f.replace(/^\d+_/, '').replace('.svg', '').replace(/_/g, ' ');
      return `
        <div class="wireframe-card">
          <div class="wireframe-caption">${label.toUpperCase()} (${f})</div>
          <div class="wireframe-svg">${svgContent}</div>
        </div>
      `;
    })
    .join('\n');
}

async function main() {
  const executablePath = findBrowser();
  const mermaidScriptPath = path.join(ROOT, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js');
  const mermaidJs = fs.readFileSync(mermaidScriptPath, 'utf8');

  const sectionsHtml = DOC_FILES.map((doc, index) => {
    const raw = fs.readFileSync(path.join(DOCS_DIR, doc.file), 'utf8');
    let bodyHtml = renderMarkdownWithMermaid(raw);
    if (doc.file === '11_UI_Wireframes.md') {
      bodyHtml += `<div class="wireframe-gallery">${buildWireframesHtml()}</div>`;
    }
    return `
      <section class="doc-section ${index > 0 ? 'page-break' : ''}" id="sec-${index + 1}">
        ${bodyHtml}
      </section>
    `;
  }).join('\n');

  const tocHtml = DOC_FILES.map(
    (doc, i) => `
      <div class="toc-row">
        <span class="toc-title">${doc.title}</span>
        <span class="toc-dots"></span>
        <span class="toc-sec">Section ${i + 1}</span>
      </div>`
  ).join('\n');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Code0 Product Management Challenge — Botta Navya</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 15mm 18mm 15mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Inter, Arial, sans-serif;
      color: #0f172a;
      font-size: 10pt;
      line-height: 1.5;
      margin: 0;
      padding: 0;
    }
    .cover {
      min-height: 245mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 18mm 10mm;
      background: linear-gradient(155deg, #0f172a 0%, #1e293b 55%, #1d4ed8 100%);
      color: #ffffff;
      border-radius: 8px;
      page-break-after: always;
    }
    .cover-badge {
      display: inline-block;
      border: 1px solid rgba(147,197,253,0.45);
      background: rgba(59,130,246,0.2);
      color: #bfdbfe;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 9pt;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .cover h1 {
      font-size: 27pt;
      line-height: 1.18;
      margin: 18px 0 12px 0;
      color: #ffffff;
      border: none;
    }
    .cover p.subtitle {
      font-size: 12pt;
      color: #cbd5e1;
      max-width: 90%;
      line-height: 1.55;
    }
    .cover-meta {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(148, 163, 184, 0.25);
      border-radius: 8px;
      padding: 16px;
      font-size: 9.5pt;
    }
    .cover-meta div strong {
      display: block;
      color: #93c5fd;
      font-size: 8pt;
      text-transform: uppercase;
      margin-bottom: 2px;
    }
    .toc-page { page-break-after: always; }
    .toc-row {
      display: flex;
      align-items: baseline;
      margin: 7px 0;
      font-size: 10pt;
    }
    .toc-title { font-weight: 600; color: #1e293b; }
    .toc-dots { flex: 1; border-bottom: 1px dotted #cbd5e1; margin: 0 8px; }
    .toc-sec { color: #2563eb; font-size: 9pt; font-weight: 600; }
    .exec-box {
      margin-top: 22px;
      padding: 14px 16px;
      background: #eff6ff;
      border-left: 4px solid #2563eb;
      border-radius: 6px;
      font-size: 9.5pt;
    }
    .page-break { page-break-before: always; }
    h1 {
      font-size: 16pt;
      color: #0f172a;
      border-bottom: 2px solid #2563eb;
      padding-bottom: 5px;
      margin-top: 0;
      margin-bottom: 10px;
      page-break-after: avoid;
    }
    h2 {
      font-size: 12.5pt;
      color: #1e3a8a;
      margin-top: 16px;
      margin-bottom: 7px;
      page-break-after: avoid;
    }
    h3 {
      font-size: 10.5pt;
      color: #0f172a;
      margin-top: 12px;
      margin-bottom: 5px;
      page-break-after: avoid;
    }
    p, li { font-size: 9.5pt; color: #1e293b; }
    ul, ol { padding-left: 18px; margin: 6px 0; }
    blockquote {
      margin: 10px 0;
      padding: 8px 12px;
      background: #f8fafc;
      border-left: 3px solid #3b82f6;
      color: #334155;
      font-size: 9pt;
    }
    code {
      font-family: Consolas, 'Courier New', monospace;
      font-size: 8.5pt;
      background: #f1f5f9;
      padding: 1px 4px;
      border-radius: 3px;
      color: #0f172a;
    }
    pre {
      background: #0f172a;
      color: #f8fafc;
      padding: 10px;
      border-radius: 6px;
      overflow-x: auto;
      font-size: 8pt;
      white-space: pre-wrap;
      word-break: break-word;
      page-break-inside: avoid;
    }
    pre code { background: transparent; color: inherit; padding: 0; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 14px 0;
      font-size: 8.3pt;
      table-layout: auto;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 5px 7px;
      text-align: left;
      vertical-align: top;
      overflow-wrap: break-word;
    }
    th {
      background: #eff6ff;
      color: #1e3a8a;
      font-weight: 700;
    }
    tr { page-break-inside: avoid; }
    .mermaid-block {
      margin: 12px 0;
      padding: 10px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      background: #ffffff;
      text-align: center;
      page-break-inside: avoid;
    }
    .mermaid-block svg { max-width: 100%; max-height: 180mm; height: auto; }
    .wireframe-gallery { margin-top: 14px; }
    .wireframe-card {
      margin: 14px 0;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      overflow: hidden;
      page-break-inside: avoid;
    }
    .wireframe-caption {
      background: #0f172a;
      color: #e2e8f0;
      padding: 6px 10px;
      font-size: 8.5pt;
      font-weight: 700;
    }
    .wireframe-svg svg { width: 100%; height: auto; display: block; }
  </style>
</head>
<body>
  <div class="cover">
    <div>
      <span class="cover-badge">Frigga Cloud Labs · Product Management Assessment</span>
      <h1>Code0 (CodeZero) Product Management Challenge</h1>
      <p class="subtitle">
        Product Exploration, Empirical Developer Research, RICE Prioritisation, Feature Proposals,
        Complete PRD (Code0 ImpactLens), System Architecture Diagrams, UI Wireframes &amp; Rollout Strategy
      </p>
    </div>
    <div class="cover-meta">
      <div><strong>Candidate Name</strong>Botta Navya</div>
      <div><strong>Target Organisation</strong>Frigga Cloud Labs</div>
      <div><strong>Position</strong>Product Management Intern</div>
      <div><strong>Product Inspected</strong>Code0 / CodeZero (frigga.code0 v2.3.0)</div>
      <div><strong>Flagship PRD Proposal</strong>Code0 ImpactLens (RICE: 722.5)</div>
      <div><strong>Submission Date</strong>December 2026</div>
    </div>
  </div>

  <div class="toc-page">
    <h1>Table of Contents &amp; Executive Summary</h1>
    ${tocHtml}
    <div class="exec-box">
      <strong>Executive Summary:</strong> Direct architectural inspection of <code>frigga.code0</code> v2.3.0
      confirms that Code0 uniquely separates the <em>cross-repository context &amp; planning layer</em> from
      local AI agent execution (<code>claude</code>, <code>codex</code>, <code>copilot</code>,
      <code>cursor-agent</code>). Combining these findings with empirical software engineering research
      (Xia et al., 2018: 58% comprehension time; Stack Overflow 2025: 66% &ldquo;almost right&rdquo; AI debugging tax),
      we evaluate 15 product opportunities and prioritise <strong>Code0 ImpactLens</strong> (RICE 722.5) as our
      flagship PRD: a deterministic, privacy-preserving pre-edit blast-radius and risk engine integrated directly
      into Code0&apos;s Code Graph, Git Tree, and Plan-Guard workflows.
    </div>
  </div>

  ${sectionsHtml}

  <script>${mermaidJs}</script>
  <script>
    mermaid.initialize({ startOnLoad: false, theme: 'default', securityLevel: 'loose' });
    window.__renderMermaid = async () => {
      const blocks = document.querySelectorAll('.mermaid[data-b64]');
      const errors = [];
      for (let i = 0; i < blocks.length; i++) {
        const el = blocks[i];
        const b64 = el.getAttribute('data-b64') || '';
        const code = new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
        try {
          const { svg } = await mermaid.render('pdf-mmd-' + i, code);
          el.outerHTML = svg;
        } catch (err) {
          errors.push({ index: i, message: err?.message || String(err), code: code.slice(0, 120) });
        }
      }
      return errors;
    };
  </script>
</body>
</html>`;

  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    const mermaidErrors = await page.evaluate(async () => {
      if (window.__renderMermaid) return await window.__renderMermaid();
      return [];
    });
    if (mermaidErrors.length > 0) {
      throw new Error('Mermaid errors: ' + JSON.stringify(mermaidErrors, null, 2));
    }

    await page.pdf({
      path: OUTPUT_PDF,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate:
        '<div style="font-size:7.5pt;color:#64748b;width:100%;padding:0 15mm;display:flex;justify-content:space-between;"><span>Frigga Cloud Labs — Code0 PM Challenge</span><span>Botta Navya</span></div>',
      footerTemplate:
        '<div style="font-size:7.5pt;color:#64748b;width:100%;padding:0 15mm;display:flex;justify-content:space-between;"><span>Code0 ImpactLens · Product Submission</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
      margin: { top: '18mm', right: '14mm', bottom: '18mm', left: '14mm' },
    });

    const stats = fs.statSync(OUTPUT_PDF);
    console.log(`Generated ${OUTPUT_PDF} (${Math.round(stats.size / 1024)} KB)`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
