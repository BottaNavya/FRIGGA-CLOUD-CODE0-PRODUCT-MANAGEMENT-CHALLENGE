import React, { useState } from 'react';
import MermaidDiagram from '../components/MermaidDiagram';
import { PageHeader, SectionCard } from '../components/UiPrimitives';
import {
  FUNCTIONAL_REQUIREMENTS,
  NON_FUNCTIONAL_REQUIREMENTS,
  PERSONAS,
  USER_STORIES,
  WIREFRAMES,
} from '../data/pmData';
import { DIAGRAMS } from '../diagrams/diagramStrings';

export function CompletePrdPage() {
  const [priorityFilter, setPriorityFilter] = useState('All');
  const filteredFRs = FUNCTIONAL_REQUIREMENTS.filter(
    (fr) => priorityFilter === 'All' || fr.priority === priorityFilter
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7 · Implementation-Ready PRD"
        title="Code0 ImpactLens — Complete Product Requirements Document"
        description="Full technical and product specification covering overview, scope, constraints, 16 functional requirements (FR-01 to FR-16), 10 non-functional requirements, user journey, diagrams, and acceptance gates."
        badge="Target Release: Code0 v2.4.0 – v2.5.0"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="7.1 Product Overview, Scope & Constraints">
          <div className="space-y-2.5 text-xs text-slate-600">
            <p>
              <strong className="text-slate-900">Product / Feature:</strong> Code0 (<code>frigga.code0</code>) —{' '}
              <strong>Code0 ImpactLens</strong>
            </p>
            <p>
              <strong className="text-slate-900">Vision:</strong> Place deterministic cross-repo blast-radius
              intelligence directly between <em>Understand</em> and <em>Plan/Build</em> inside VS Code.
            </p>
            <p>
              <strong className="text-slate-900">In Scope (MVP):</strong> TS, TSX, JS, Python AST 1–2 hop local +
              1-hop cross-repo blast radius, 0–100 Risk Score, ego sub-graph, Staged Diff scan, and MCP{' '}
              <code>code0_get_blast_radius</code> Plan-Guard.
            </p>
            <p>
              <strong className="text-slate-900">Out of Scope:</strong> Automated cross-repo PR creation, live
              runtime APM ingestion (handled by Vörr AI), non-Git VCS.
            </p>
            <p>
              <strong className="text-slate-900">Privacy Constraint:</strong> Zero raw source files leave disk;
              all AST parsing runs locally via WASM Tree-sitter + <code>sql.js</code>.
            </p>
          </div>
        </SectionCard>

        <SectionCard title="7.6 End-to-End User Journey (8 Steps)">
          <ol className="space-y-1.5 text-xs text-slate-600 list-decimal pl-4">
            <li>User opens VS Code; <code>frigga.code0</code> activates and loads local <code>sql.js</code> graph.</li>
            <li>User opens <code>orbit-backend</code> (alongside uncloned <code>pulse-service</code> &amp; <code>orbit-frontend</code>).</li>
            <li>User triggers <strong>Analyze Blast Radius</strong> on <code>verifySession()</code> or Staged Changes.</li>
            <li><code>indexer.js</code> queries local 2-hop callers while backend resolves cross-repo consumers (&lt;3s).</li>
            <li>ImpactLens shows <strong>Risk 78/100 (High)</strong>, 4 local callers, 3 uncloned repos, 1 test gap.</li>
            <li>User inspects uncloned <code>pulse-service</code> snippet &amp; dashed HTTP evidence without cloning.</li>
            <li>User clicks <strong>Create Contract-Safe Plan</strong>; agent adds backward-compatible steps &amp; tests.</li>
            <li>Extension logs anonymized latency, risk tier, and edge accuracy feedback.</li>
          </ol>
        </SectionCard>
      </div>

      <SectionCard
        title="7.4 Functional Requirements (FR-01 to FR-16)"
        subtitle="Filter by priority to inspect MVP P0 vs. P1/P2 capabilities"
      >
        <div className="flex gap-2 mb-4">
          {['All', 'P0', 'P1', 'P2'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriorityFilter(p)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                priorityFilter === p
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="p-3 font-semibold">ID</th>
                <th className="p-3 font-semibold">Requirement</th>
                <th className="p-3 font-semibold">Priority</th>
                <th className="p-3 font-semibold">Expected Behaviour</th>
                <th className="p-3 font-semibold">Acceptance Criteria</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFRs.map((fr) => (
                <tr key={fr.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-blue-700 whitespace-nowrap">{fr.id}</td>
                  <td className="p-3 font-semibold text-slate-900">{fr.title}</td>
                  <td className="p-3">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-800">
                      {fr.priority}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600">{fr.behaviour}</td>
                  <td className="p-3 text-slate-600">{fr.ac}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="7.5 Non-Functional Requirements & 7.11 Acceptance Gates">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {NON_FUNCTIONAL_REQUIREMENTS.map((nfr) => (
            <div key={nfr.category} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <div className="font-bold text-slate-900">{nfr.category}</div>
              <div className="mt-1 text-slate-600">{nfr.spec}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function PersonasPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7.2 · User Research"
        title="Target User Personas"
        description="Three grounded engineering personas representing Code0's primary adopters across skill levels and responsibilities."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {PERSONAS.map((p) => (
          <SectionCard key={p.name} title={p.name} subtitle={`${p.role} · ${p.meta}`}>
            <div className="space-y-3 text-xs text-slate-600">
              <div>
                <div className="font-bold text-slate-900 mb-1">Goals</div>
                <ul className="list-disc pl-4 space-y-1">
                  {p.goals.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-1">Responsibilities</div>
                <ul className="list-disc pl-4 space-y-1">
                  {p.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-1">Frustrations &amp; Pain Points</div>
                <ul className="list-disc pl-4 space-y-1">
                  {[...p.frustrations, ...p.painPoints].map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-1">Needs</div>
                <ul className="list-disc pl-4 space-y-1">
                  {p.needs.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-emerald-900">
                <strong>Expected Product Value:</strong> {p.value}
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}

export function UserStoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7.3 · Agile Backlog"
        title="Prioritised User Stories (12 Stories)"
        description="Structured user stories with clear testable acceptance criteria for ImpactLens engineering execution."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {USER_STORIES.map((us) => (
          <SectionCard key={us.id} title={`${us.id} · ${us.persona}`} subtitle={`Priority: ${us.priority}`}>
            <p className="text-xs font-medium text-slate-900 leading-relaxed mb-3">{us.story}</p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-600">
              <strong className="text-slate-800">Acceptance Criteria:</strong> {us.ac}
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}

export function DiagramsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7.7 · System & Workflow Diagrams"
        title="Architecture, Interaction & Data Flow Diagrams"
        description="Five live-rendered Mermaid diagrams illustrating Code0 ImpactLens workflows, extension host architecture, sequence calls, AI plan-guard logic, and local-first privacy."
        badge="5 Mermaid Diagrams"
      />
      <div className="space-y-6">
        {DIAGRAMS.map((d) => (
          <MermaidDiagram key={d.id} title={d.title} caption={d.caption} chart={d.chart} />
        ))}
      </div>
    </div>
  );
}

export function WireframesPage() {
  const [selected, setSelected] = useState(WIREFRAMES[0]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7.8 · UI/UX Design"
        title="VS Code-Inspired UI/UX Wireframes (5 Screens)"
        description="High-resolution VS Code Dark+ wireframes aligned directly with PRD functional requirements (FR-01 to FR-16) and Proposal #2 layered architecture."
        badge="5 Interactive Mockups"
      />

      <div className="flex flex-wrap gap-2">
        {WIREFRAMES.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setSelected(w)}
            className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
              selected.id === w.id
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Screen {w.id}
          </button>
        ))}
      </div>

      <SectionCard title={selected.title} subtitle={`PRD Alignment: ${selected.prdRefs}`}>
        <p className="text-xs text-slate-600 mb-4">{selected.summary}</p>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-2 overflow-hidden">
          <img src={selected.file} alt={selected.title} className="w-full h-auto rounded-lg" />
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WIREFRAMES.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setSelected(w)}
            className={`text-left rounded-xl border p-3 transition-all ${
              selected.id === w.id
                ? 'border-blue-500 ring-2 ring-blue-100 bg-white'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <img src={w.file} alt={w.title} className="w-full h-32 object-cover rounded-lg bg-slate-900 mb-2" />
            <div className="text-xs font-bold text-slate-900">{w.title}</div>
            <div className="text-[11px] text-blue-600 mt-0.5">{w.prdRefs}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
