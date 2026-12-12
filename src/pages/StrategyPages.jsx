import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, ArrowRight } from 'lucide-react';
import { PageHeader, SectionCard } from '../components/UiPrimitives';
import { OPPORTUNITIES } from '../data/pmData';

export function OpportunitiesPage() {
  const [filterQuadrant, setFilterQuadrant] = useState('All');
  const quadrants = ['All', 'High-Impact Strategic', 'Quick Win', 'Incremental / Niche', 'Long-Term Strategic'];

  const visible = OPPORTUNITIES.filter((o) => filterQuadrant === 'All' || o.quadrant === filterQuadrant);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 4 · Product Strategy"
        title="15 Differentiated Product Improvement Opportunities"
        description="Realistic, architecture-grounded capabilities tailored to Code0's WASM Tree-sitter index, Cross-Repo Code Graph, Git Tree, and MCP agent orchestration."
        badge="15 Full Specifications"
      />

      <div className="flex flex-wrap gap-2">
        {quadrants.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setFilterQuadrant(q)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
              filterQuadrant === q
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {visible.map((opp) => (
          <SectionCard
            key={opp.id}
            title={`${opp.id}. ${opp.name}`}
            subtitle={`${opp.priority} · ${opp.quadrant} · Feasibility: ${opp.feasibility} · Complexity: ${opp.complexity}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="space-y-2">
                <p>
                  <strong className="text-slate-900">Problem Solved:</strong> {opp.problem}
                </p>
                <p>
                  <strong className="text-slate-900">Target Users:</strong> {opp.users}
                </p>
                <p>
                  <strong className="text-slate-900">Proposed Solution:</strong> {opp.solution}
                </p>
                <p>
                  <strong className="text-slate-900">How It Works:</strong> {opp.howItWorks}
                </p>
              </div>
              <div className="space-y-2">
                <p>
                  <strong className="text-slate-900">Expected Benefits:</strong> {opp.benefits}
                </p>
                <p>
                  <strong className="text-slate-900">Dependencies:</strong>{' '}
                  <code className="bg-slate-100 px-1 py-0.5 rounded">{opp.dependencies}</code>
                </p>
                <p>
                  <strong className="text-slate-900">Potential Limitations:</strong> {opp.limitations}
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <span className="rounded bg-blue-50 border border-blue-200 px-2 py-0.5 font-mono font-bold text-blue-700">
                    RICE: {opp.rice}
                  </span>
                  {opp.id <= 3 && (
                    <Link
                      to={`/proposal-${opp.id}`}
                      className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline"
                    >
                      View Full Proposal <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}

export function PrioritisationPage() {
  const [sortBy, setSortBy] = useState('rice');
  const [sortDir, setSortDir] = useState('desc');

  const sorted = useMemo(() => {
    const copy = [...OPPORTUNITIES];
    copy.sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      return sortDir === 'desc' ? bv - av : av - bv;
    });
    return copy;
  }, [sortBy, sortDir]);

  const toggleSort = (col) => {
    if (sortBy === col) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Part 5 · Quantitative Prioritisation"
        title="RICE Scoring & Impact vs. Effort Matrix"
        description="Transparent cohort-based RICE model (Reach × Impact × Confidence / Effort) paired with a 2×2 Impact vs. Effort portfolio matrix."
        badge="Top 3 Selected for Proposals"
      />

      <SectionCard
        title="Scoring Assumptions (Explicit PM Planning Cohort: 1,000 Active Code0 Devs / Quarter)"
        subtitle="All Reach & Effort estimates are explicit planning assumptions calibrated on v2.3.0 primitives"
      >
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs text-slate-600">
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <div className="font-bold text-slate-900">Reach (R)</div>
            <div>Users encountering the workflow per quarter (400–900 / 1,000).</div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <div className="font-bold text-slate-900">Impact (I)</div>
            <div>3.0 Massive · 2.0 High · 1.5 Med-High · 1.0 Medium.</div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <div className="font-bold text-slate-900">Confidence (C)</div>
            <div>60%–90% based on existing WASM/SQLite/MCP readiness.</div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <div className="font-bold text-slate-900">Effort (E)</div>
            <div>Person-months across Extension Host, Backend, Webview, QA.</div>
          </div>
        </div>
      </SectionCard>

      {/* RICE Bar Chart & Interactive Table */}
      <SectionCard title="RICE Score Ranking (Click Column Headers to Sort)">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="p-3 font-semibold">Feature Opportunity</th>
                {[
                  { key: 'reach', label: 'Reach' },
                  { key: 'impact', label: 'Impact' },
                  { key: 'confidence', label: 'Confidence' },
                  { key: 'effort', label: 'Effort (pm)' },
                  { key: 'rice', label: 'RICE Score' },
                ].map((c) => (
                  <th key={c.key} className="p-3 font-semibold">
                    <button
                      type="button"
                      onClick={() => toggleSort(c.key)}
                      className="inline-flex items-center gap-1 hover:text-blue-600"
                    >
                      {c.label}
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                ))}
                <th className="p-3 font-semibold">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((item) => (
                <tr key={item.id} className={item.id <= 3 ? 'bg-blue-50/30' : 'hover:bg-slate-50'}>
                  <td className="p-3 font-medium text-slate-900">
                    #{item.id} {item.name}
                  </td>
                  <td className="p-3 font-mono">{item.reach}</td>
                  <td className="p-3 font-mono">{item.impact.toFixed(1)}</td>
                  <td className="p-3 font-mono">{Math.round(item.confidence * 100)}%</td>
                  <td className="p-3 font-mono">{item.effort.toFixed(1)}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 w-12">{item.rice}</span>
                      <div className="h-2 w-24 rounded-full bg-slate-200 overflow-hidden hidden sm:block">
                        <div
                          className={`h-full rounded-full ${item.id <= 3 ? 'bg-blue-600' : 'bg-slate-500'}`}
                          style={{ width: `${Math.min(100, (item.rice / 722.5) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        item.priority.startsWith('P0')
                          ? 'bg-blue-100 text-blue-800'
                          : item.priority.startsWith('P1')
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Impact vs Effort Visual Matrix */}
      <SectionCard
        title="Impact vs. Effort Visual Matrix (4 Strategic Quadrants)"
        subtitle="Effort (1.5–5.5 person-months) on X-axis vs. Impact (1.0–3.0) on Y-axis"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/40 p-4">
            <div className="font-bold text-emerald-900 mb-2">
              Quick Wins (High Impact ≥1.5, Low Effort ≤2.5 pm)
            </div>
            <ul className="space-y-1.5 text-slate-700">
              {OPPORTUNITIES.filter((o) => o.quadrant === 'Quick Win').map((o) => (
                <li key={o.id} className="flex justify-between gap-2">
                  <span>• #{o.id} {o.name}</span>
                  <span className="font-mono font-semibold text-emerald-800">RICE {o.rice}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border-2 border-blue-200 bg-blue-50/40 p-4">
            <div className="font-bold text-blue-900 mb-2">
              High-Impact Strategic Bets (Impact 2.0–3.0, Medium Effort)
            </div>
            <ul className="space-y-1.5 text-slate-700">
              {OPPORTUNITIES.filter((o) => o.quadrant === 'High-Impact Strategic').map((o) => (
                <li key={o.id} className="flex justify-between gap-2">
                  <span>• #{o.id} {o.name}</span>
                  <span className="font-mono font-semibold text-blue-800">RICE {o.rice}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="font-bold text-slate-800 mb-2">
              Incremental / Targeted Features
            </div>
            <ul className="space-y-1.5 text-slate-600">
              {OPPORTUNITIES.filter((o) => o.quadrant === 'Incremental / Niche').map((o) => (
                <li key={o.id} className="flex justify-between gap-2">
                  <span>• #{o.id} {o.name}</span>
                  <span className="font-mono font-semibold">RICE {o.rice}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
            <div className="font-bold text-amber-900 mb-2">
              Long-Term Ecosystem Bets (High Effort ≥4.0 pm)
            </div>
            <ul className="space-y-1.5 text-slate-700">
              {OPPORTUNITIES.filter((o) => o.quadrant === 'Long-Term Strategic').map((o) => (
                <li key={o.id} className="flex justify-between gap-2">
                  <span>• #{o.id} {o.name}</span>
                  <span className="font-mono font-semibold text-amber-800">RICE {o.rice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
