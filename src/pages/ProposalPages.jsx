import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/UiPrimitives';
import { PROPOSALS } from '../data/pmData';

export function ProposalPage({ proposalId }) {
  const proposal = PROPOSALS.find((p) => p.id === proposalId) || PROPOSALS[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Part 6 · Feature Proposal ${proposal.id} of 3`}
        title={proposal.title}
        description={proposal.executiveSummary}
        badge={proposal.badge}
      />

      {proposal.id === 1 && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-blue-900">
            <strong>Selected for Complete PRD:</strong> This proposal was selected as our highest-scoring
            flagship capability (`RICE 722.5`) and expanded into full functional requirements, diagrams, and
            wireframes.
          </div>
          <Link
            to="/prd"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Open Complete PRD <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="Problem Statement & Developer Pain Points">
          <p className="text-xs text-slate-700 leading-relaxed mb-3">{proposal.problemStatement}</p>
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
            {proposal.painPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Proposed Solution & Core Functionalities">
          <p className="text-xs text-slate-700 leading-relaxed mb-3">{proposal.solution}</p>
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
            {proposal.coreFunctionalities.map((fn) => (
              <li key={fn}>{fn}</li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="Target Personas & User Workflow">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {proposal.personas.map((persona) => (
              <span
                key={persona}
                className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700"
              >
                {persona}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-600 mb-2">
            <strong className="text-slate-900">Workflow:</strong> {proposal.workflow}
          </p>
          <p className="text-xs text-slate-600">
            <strong className="text-slate-900">User Journey:</strong> {proposal.journey}
          </p>
        </SectionCard>

        <SectionCard title="Technical Architecture, AI & Data Requirements">
          <div className="space-y-2 text-xs text-slate-600">
            <p>
              <strong className="text-slate-900">Architecture:</strong> {proposal.architecture}
            </p>
            <p>
              <strong className="text-slate-900">AI Integration:</strong> {proposal.aiRequirements}
            </p>
            <p>
              <strong className="text-slate-900">Data Requirements:</strong> {proposal.dataRequirements}
            </p>
            <p>
              <strong className="text-slate-900">Dependencies:</strong>{' '}
              <code className="bg-slate-100 px-1 py-0.5 rounded">{proposal.dependencies}</code>
            </p>
            <p>
              <strong className="text-slate-900">Feasibility:</strong> {proposal.feasibility}
            </p>
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SectionCard title="Risks & Limitations">
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
            {proposal.risks.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Expected Benefits & Success Metrics">
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 mb-3">
            {proposal.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="border-t border-slate-100 pt-2 space-y-1 text-xs text-blue-800">
            {proposal.metrics.map((m) => (
              <div key={m}>• {m}</div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="MVP Scope vs. Future Roadmap">
          <p className="text-xs text-slate-600 mb-3">
            <strong className="text-slate-900">MVP Scope:</strong> {proposal.mvpScope}
          </p>
          <p className="text-xs text-slate-600">
            <strong className="text-slate-900">Future Enhancements:</strong> {proposal.future}
          </p>
        </SectionCard>
      </div>
    </div>
  );
}
