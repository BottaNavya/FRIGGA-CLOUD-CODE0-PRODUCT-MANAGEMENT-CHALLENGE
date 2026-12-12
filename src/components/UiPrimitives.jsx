import React from 'react';

export function PageHeader({ eyebrow, title, description, badge }) {
  return (
    <div className="mb-6 border-b border-slate-200 pb-5">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {eyebrow}
          </span>
        )}
        {badge && (
          <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
            {badge}
          </span>
        )}
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
      {description && <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">{description}</p>}
    </div>
  );
}

export function EvidenceBadge({ type }) {
  const styles = {
    Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Observation: 'bg-amber-50 text-amber-700 border-amber-200',
    Assumption: 'bg-purple-50 text-purple-700 border-purple-200',
    Proposal: 'bg-blue-50 text-blue-700 border-blue-200',
    Pending: 'bg-rose-50 text-rose-700 border-rose-200',
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
        styles[type] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {type}
    </span>
  );
}

export function StatCard({ label, value, sub, accent = 'blue' }) {
  const accentMap = {
    blue: 'border-l-blue-600',
    emerald: 'border-l-emerald-600',
    amber: 'border-l-amber-500',
    indigo: 'border-l-indigo-600',
  };
  return (
    <div
      className={`rounded-xl border border-slate-200 border-l-4 ${
        accentMap[accent] || accentMap.blue
      } bg-white p-4 shadow-sm`}
    >
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-bold text-slate-900">{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-500">{sub}</div>}
    </div>
  );
}

export function SectionCard({ title, subtitle, children, className = '' }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden ${className}`}>
      {(title || subtitle) && (
        <div className="border-b border-slate-100 bg-slate-50/60 px-5 py-3.5">
          {title && <h2 className="text-base font-semibold text-slate-900">{title}</h2>}
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}
