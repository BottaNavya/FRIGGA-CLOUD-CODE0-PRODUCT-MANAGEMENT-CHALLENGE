import React from 'react';
import { ExternalLink } from 'lucide-react';
import { EvidenceBadge, PageHeader, SectionCard } from '../components/UiPrimitives';
import { REFERENCES, ROADMAP_PHASES, SUCCESS_METRICS, USAGE_REFLECTIONS } from '../data/pmData';

export function RoadmapPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7.9 · Execution Plan"
        title="5-Phase Implementation Roadmap"
        description="12-week proposed delivery plan moving Code0 ImpactLens from user validation through MVP, MCP Plan-Guard integration, Beta launch, and 8-language GA release."
        badge="Timelines Marked as Proposed"
      />
      <div className="space-y-4">
        {ROADMAP_PHASES.map((phase, idx) => (
          <SectionCard key={phase.phase} title={phase.phase} subtitle={`${phase.timeline} · Owners: ${phase.roles}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
              <div>
                <div className="font-bold text-slate-900 mb-1.5">Key Activities</div>
                <ul className="list-disc pl-4 space-y-1">
                  {phase.activities.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-bold text-slate-900 mb-1.5">Deliverables &amp; Dependencies</div>
                <ul className="list-disc pl-4 space-y-1 mb-2">
                  {phase.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p>
                  <strong className="text-slate-900">Dependencies:</strong> {phase.dependencies}
                </p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3">
                <div className="font-bold text-amber-900 mb-1">Phase {idx + 1} Key Risk &amp; Mitigation</div>
                <p className="text-amber-900/90">{phase.risks}</p>
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}

export function MetricsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 7.10 · Measurement Framework"
        title="Success Metrics & KPI Dashboard"
        description="Outcome-oriented KPIs measuring comprehension speed, task completion, adoption, retention, plan acceptance, satisfaction, and reliability."
        badge="Proposed Targets Clearly Marked as Assumptions"
      />

      <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-xs text-purple-900">
        <strong>Baseline Integrity Note:</strong> Frigga Cloud Labs does not publish internal Code0 telemetry.
        All numeric targets below are explicit <strong>[Assumption]</strong> targets to be baselined during Phase 1
        controlled benchmarks and Phase 4 Beta. Zero source code is ever logged in telemetry.
      </div>

      <SectionCard title="KPI Specification & Measurement Plan">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="p-3 font-semibold">KPI Metric</th>
                <th className="p-3 font-semibold">How It Is Measured</th>
                <th className="p-3 font-semibold">Proposed Target (Assumption)</th>
                <th className="p-3 font-semibold">Counter-Metric / Guardrail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SUCCESS_METRICS.map((m) => (
                <tr key={m.metric} className="hover:bg-slate-50">
                  <td className="p-3 font-semibold text-slate-900">{m.metric}</td>
                  <td className="p-3 text-slate-600">{m.measurement}</td>
                  <td className="p-3 font-mono font-semibold text-blue-700">{m.target}</td>
                  <td className="p-3 text-slate-600">{m.guardrail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}

export function UsageReflectionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 8 · Practical Code0 Reflection"
        title="Code0 Practical Usage Reflection (5 Scenarios)"
        description="Honest separation between what was independently verified in frigga.code0 v2.3.0 artifacts and live interactive sessions reserved for hands-on testing."
        badge="Zero Fabricated Testing"
      />

      <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-xs text-rose-900">
        <strong>Anti-Fabrication Compliance:</strong> Live interactive Code0 chat turns and personal screenshots have
        not been invented. Uncompleted live sections are explicitly marked{' '}
        <code className="bg-rose-100 px-1.5 py-0.5 rounded font-semibold">
          [TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]
        </code>
        .
      </div>

      <div className="space-y-4">
        {USAGE_REFLECTIONS.map((ref) => (
          <SectionCard key={ref.id} title={`Example ${ref.id}: ${ref.title}`} subtitle={`Objective: ${ref.objective}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="space-y-2">
                <p>
                  <strong className="text-slate-900">Task Attempted:</strong> {ref.task}
                </p>
                <div className="rounded-lg border border-rose-200 bg-rose-50/40 p-2.5 space-y-1">
                  <div className="flex items-center gap-2">
                    <EvidenceBadge type="Pending" />
                    <span className="font-semibold text-rose-900">Live Interaction Placeholders</span>
                  </div>
                  <p>
                    <strong>Prompt:</strong> <code>{ref.promptPlaceholder}</code>
                  </p>
                  <p>
                    <strong>Screenshot:</strong> <code>{ref.screenshotPlaceholder}</code>
                  </p>
                  <p>
                    <strong>Observed Output:</strong> <code>{ref.outputPlaceholder}</code>
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-2.5">
                  <div className="flex items-center gap-2 mb-1">
                    <EvidenceBadge type="Verified" />
                    <span className="font-semibold text-emerald-900">Independently Verified in v2.3.0</span>
                  </div>
                  <p>{ref.verified}</p>
                </div>
                <p>
                  <strong className="text-slate-900">What Code0 Helps With:</strong> {ref.helpedWith}
                </p>
                <p>
                  <strong className="text-slate-900">Challenges Observed:</strong> {ref.challenges}
                </p>
                <p>
                  <strong className="text-blue-700">Improvement Opportunity:</strong> {ref.improvement}
                </p>
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}

export function ReferencesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 15 · Citations & Sources"
        title="Verified References & Credible Sources"
        description="Every product capability, architecture detail, and developer productivity statistic cited in this submission maps to the sources below."
      />
      <SectionCard title="Source Directory">
        <div className="divide-y divide-slate-100 text-xs">
          {REFERENCES.map((r) => (
            <div key={r.title} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 mr-2">
                  {r.category}
                </span>
                <span className="font-semibold text-slate-900">{r.title}</span>
                <p className="mt-1 text-slate-600">{r.note}</p>
              </div>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 shrink-0 rounded-lg border border-slate-200 px-2.5 py-1.5 font-medium text-blue-600 hover:bg-blue-50"
              >
                Open Source <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
