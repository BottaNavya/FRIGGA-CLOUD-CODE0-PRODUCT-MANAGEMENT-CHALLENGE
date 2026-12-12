import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, Search } from 'lucide-react';
import { EvidenceBadge, PageHeader, SectionCard, StatCard } from '../components/UiPrimitives';
import {
  CHALLENGE_META,
  DEVELOPER_PROBLEMS,
  FEATURE_EVALUATION,
  OPPORTUNITIES,
  REPO_ARCHITECTURE_SUMMARY,
  VERIFIED_CODE0_FACTS,
} from '../data/pmData';

export function OverviewDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 sm:p-8 text-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-300 uppercase tracking-wider">
          <span>Frigga Cloud Labs · PM Intern Challenge</span>
          <span>•</span>
          <span>Candidate: {CHALLENGE_META.candidate}</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight">
          Code0 (CodeZero) Product Intelligence &amp; PRD Portal
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-300 leading-relaxed">
          Complete product exploration, empirical developer research, 15 improvement opportunities, RICE
          prioritisation, 3 detailed proposals, and an implementation-ready PRD for{' '}
          <strong className="text-white">Code0 ImpactLens</strong> — grounded in direct inspection of{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">frigga.code0 v2.3.0</code>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/prd"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            Read Complete PRD (ImpactLens)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/prioritisation"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
          >
            Explore RICE Matrix
          </Link>
          <Link
            to="/wireframes"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
          >
            Inspect 5 UI Wireframes
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Flagship PRD Feature (RICE 722.5)"
          value="Code0 ImpactLens"
          sub="Pre-edit cross-repo blast radius & Risk Score"
          accent="blue"
        />
        <StatCard
          label="Program Comprehension Tax"
          value="~58% of Time"
          sub="Xia et al. (IEEE TSE, 2018 · 3,148 hrs)"
          accent="indigo"
        />
        <StatCard
          label="AI 'Almost Right' Frustration"
          value="66% of Devs"
          sub="Stack Overflow 2025 Survey (33% trust)"
          accent="amber"
        />
        <StatCard
          label="Opportunities & Requirements"
          value="15 Ideas · 16 FRs"
          sub="3 proposals, 5 diagrams, 5 wireframes"
          accent="emerald"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard
          title="Verified Code0 Architecture Snapshot (v2.3.0)"
          subtitle="Observed directly in frigga.code0-2.3.0 package.json, dist/, and official screenshots"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {VERIFIED_CODE0_FACTS.map((fact) => (
              <div key={fact.label} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                <div className="text-[11px] font-medium text-slate-500">{fact.label}</div>
                <div className="mt-1 text-base font-bold text-slate-900">{fact.value}</div>
                <div className="mt-0.5 text-xs text-slate-600">{fact.note}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <EvidenceBadge type="Verified" />
            <span className="text-xs text-slate-600">
              All existing product claims distinguish verified facts from observations &amp; assumptions.
            </span>
          </div>
        </SectionCard>

        <SectionCard
          title="Top 3 Prioritised Product Proposals"
          subtitle="Ranked by RICE (Reach × Impact × Confidence / Effort)"
        >
          <div className="space-y-3">
            {OPPORTUNITIES.slice(0, 3).map((opp, idx) => (
              <Link
                key={opp.id}
                to={`/proposal-${idx + 1}`}
                className="block rounded-lg border border-slate-200 p-3 hover:border-blue-300 hover:bg-blue-50/30 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-blue-700">
                    #{idx + 1} · {opp.priority}
                  </span>
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-mono font-semibold text-white">
                    RICE {opp.rice}
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">{opp.name}</div>
                <p className="mt-0.5 text-xs text-slate-600">{opp.problem}</p>
              </Link>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Submission Completeness Navigation" subtitle="All 17 interactive sections + editable Markdown & consolidated PDF">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            { to: '/experience-report', label: 'Product Experience Report & Repo Analysis' },
            { to: '/problem-research', label: '13 Developer Problems & Empirical Sources' },
            { to: '/opportunities', label: '15 Differentiated Improvement Opportunities' },
            { to: '/prioritisation', label: 'RICE Scoring & Impact-Effort Matrix' },
            { to: '/prd', label: 'Implementation-Ready PRD (FR-01 to FR-16)' },
            { to: '/diagrams', label: '5 Live Rendered Mermaid Architecture Flows' },
            { to: '/wireframes', label: '5 VS Code Dark+ UI Wireframe Mockups' },
            { to: '/roadmap', label: '5-Phase Rollout & KPI Measurement Plan' },
            { to: '/usage-reflection', label: '5 Code0 Reflection Examples (No Fabrication)' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function ExperienceReportPage() {
  const screenshots = [
    { src: '/assets/screenshots/graph.png', title: 'Code Graph (Official Screenshot)', note: 'Shows 400 nodes, 1,151 edges, 101 inferred service calls, and 2,340 un-drawn internal links — illustrating dense hairball overlap.' },
    { src: '/assets/screenshots/trace.png', title: 'Functions / Feature Mapping', note: 'Traces ENTRY → GOES THROUGH across modules; notably includes *.test.ts files inside ENTRY.' },
    { src: '/assets/screenshots/git.png', title: 'Git Tree Workspace', note: 'Visual branch rail, commit history, stashes, and drag-to-merge workflow.' },
    { src: '/assets/screenshots/chat.png', title: 'Context-Aware Chat', note: 'Diagnostic reasoning across 13 indexed repos; reveals a real 500 error in Functions when analyzing a non-HTTP VS Code extension repo.' },
    { src: '/assets/screenshots/plan.jpg', title: 'Plans, Tasks & Plan Guard', note: 'Highlights hedging-phrase detection ("1 hedging phrase found") and explicit "Commands this plan allows".' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 1 & Part 2 · Product Exploration"
        title="Product Experience Report — Code0 (CodeZero)"
        description="Deep architectural evaluation of frigga.code0 v2.3.0, distinguishing verified capabilities from screenshot observations and proposed improvements."
        badge="Inspected: frigga.code0 v2.3.0 (Build 48)"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SectionCard title="Product Vision">
          <p className="text-xs text-slate-600 leading-relaxed">
            Eliminate blind coding in multi-repository architectures by uniting local-first cross-repo indexing,
            visual feature tracing, Git history, and agent-agnostic orchestration inside VS Code (
            <strong className="text-slate-900">Understand → Plan → Build</strong>).
          </p>
        </SectionCard>
        <SectionCard title="Target Audience">
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>Multi-repo backend &amp; full-stack engineers</li>
            <li>Newly onboarded developers ramping on complex systems</li>
            <li>Teams using Claude Code, Codex, Copilot, or Cursor CLIs</li>
            <li>Privacy-sensitive enterprises prohibiting source uploads</li>
          </ul>
        </SectionCard>
        <SectionCard title="Core Value Proposition">
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>Context across uncloned org repos without local clones</li>
            <li>Local Tree-sitter WASM + SQLite indexing (source stays on disk)</li>
            <li>Turn-boundary agent switching without credential proxying</li>
            <li>Structured planning with hedging &amp; command guardrails</li>
          </ul>
        </SectionCard>
      </div>

      <SectionCard
        title="Feature Evaluation Matrix"
        subtitle="Verified capabilities paired with direct observations and product improvement opportunities"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="p-3 font-semibold">Feature</th>
                <th className="p-3 font-semibold">What It Does</th>
                <th className="p-3 font-semibold">Developer Value</th>
                <th className="p-3 font-semibold">Observations</th>
                <th className="p-3 font-semibold">Improvement Opportunity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FEATURE_EVALUATION.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/70">
                  <td className="p-3 font-semibold text-slate-900 whitespace-nowrap">{row.feature}</td>
                  <td className="p-3 text-slate-600">{row.whatItDoes}</td>
                  <td className="p-3 text-slate-600">{row.value}</td>
                  <td className="p-3 text-amber-800 bg-amber-50/40">{row.observation}</td>
                  <td className="p-3 text-blue-800 bg-blue-50/30 font-medium">{row.opportunity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard
        title="GitHub Repository & Extension Bundle Analysis"
        subtitle="Verified architecture of frigga.code0 v2.3.0 & challenge repository inspection"
      >
        <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
          <strong>Challenge Repository Check:</strong>{' '}
          <a
            href={CHALLENGE_META.challengeRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline inline-flex items-center gap-1"
          >
            BottaNavya/FRIGGA-CLOUD-CODE0-PRODUCT-MANAGEMENT-CHALLENGE
            <ExternalLink className="h-3 w-3" />
          </a>{' '}
          was inspected via <code className="bg-slate-200 px-1 rounded">git ls-remote</code> and confirmed
          currently empty (0 commits). Therefore, technical exploration below reflects the verified{' '}
          <code className="bg-slate-200 px-1 rounded">frigga-cloud/code-zero</code> &amp;{' '}
          <code className="bg-slate-200 px-1 rounded">frigga.code0-2.3.0</code> bundle plus this portal&apos;s own
          modular React codebase.
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="p-3 font-semibold">Module / Entry Point</th>
                <th className="p-3 font-semibold">Architectural Role</th>
                <th className="p-3 font-semibold">Verified Details &amp; Inter-Module Communication</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {REPO_ARCHITECTURE_SUMMARY.map((item) => (
                <tr key={item.module}>
                  <td className="p-3 font-mono font-semibold text-slate-900">{item.module}</td>
                  <td className="p-3 text-blue-700 font-medium">{item.role}</td>
                  <td className="p-3 text-slate-600">{item.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard
        title="Official CodeZero UI Screenshots Inspected"
        subtitle="Source: github.com/frigga-cloud/code-zero/media/screenshots"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {screenshots.map((shot) => (
            <div key={shot.src} className="rounded-lg border border-slate-200 overflow-hidden bg-slate-900">
              <img src={shot.src} alt={shot.title} className="w-full h-56 object-cover object-top" />
              <div className="bg-white p-3">
                <div className="text-xs font-bold text-slate-900">{shot.title}</div>
                <p className="mt-1 text-xs text-slate-600">{shot.note}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function ProblemResearchPage() {
  const [query, setQuery] = useState('');
  const filtered = DEVELOPER_PROBLEMS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.why.toLowerCase().includes(query.toLowerCase()) ||
      p.code0Fix.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 3 · Empirical Research"
        title="Developer Problem Research (13 Core Challenges)"
        description="Industry research from IEEE TSE (Xia et al., 2018), Stack Overflow 2025, DORA 2024–2025, and GitHub Octoverse mapped directly to Code0 capabilities."
        badge="Zero Fabricated Statistics"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Program Comprehension Time" value="58%" sub="Xia et al. (2018), 78 devs, 3,148 hrs" accent="blue" />
        <StatCard label="AI 'Almost Right' Tax" value="66% / 45%" sub="66% almost right · 45% longer debugging (SO 2025)" accent="amber" />
        <StatCard label="AI Trust Deficit" value="33% Trust" sub="84% use AI, only 3% highly trust (SO 2025)" accent="indigo" />
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search developer problems..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <SectionCard key={item.id} title={`${item.id}. ${item.title}`} subtitle={`Affected: ${item.who}`}>
            <div className="space-y-2 text-xs text-slate-600">
              <p>
                <strong className="text-slate-900">Why it happens:</strong> {item.why}
              </p>
              <p>
                <strong className="text-slate-900">Productivity impact:</strong> {item.impact}
              </p>
              <p>
                <strong className="text-slate-900">Existing workarounds:</strong> {item.workaround}
              </p>
              <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-2.5 text-blue-900">
                <strong>How Code0 addresses it:</strong> {item.code0Fix}
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
