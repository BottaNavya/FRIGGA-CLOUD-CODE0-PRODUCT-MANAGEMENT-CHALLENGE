import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#eff6ff',
    primaryTextColor: '#0f172a',
    primaryBorderColor: '#2563eb',
    lineColor: '#475569',
    secondaryColor: '#f8fafc',
    tertiaryColor: '#f1f5f9',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '13px',
  },
  securityLevel: 'loose',
  flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
  sequence: { useMaxWidth: true },
});

export default function MermaidDiagram({ chart, title, caption }) {
  const reactId = useId().replace(/:/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  const [showSource, setShowSource] = useState(false);

  useEffect(() => {
    let active = true;
    async function renderDiagram() {
      try {
        setError('');
        const { svg: renderedSvg } = await mermaid.render(`mmd-${reactId}-${Date.now()}`, chart);
        if (active) setSvg(renderedSvg);
      } catch (err) {
        if (active) setError(err?.message || 'Unable to render diagram');
      }
    }
    renderDiagram();
    return () => {
      active = false;
    };
  }, [chart, reactId]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
        <div>
          {title && <h3 className="text-sm font-semibold text-slate-900">{title}</h3>}
          {caption && <p className="text-xs text-slate-500 mt-0.5">{caption}</p>}
        </div>
        <button
          type="button"
          onClick={() => setShowSource((v) => !v)}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          {showSource ? 'View Diagram' : 'View Mermaid Source'}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        {showSource ? (
          <pre className="rounded-lg bg-slate-900 p-4 text-xs text-slate-100 overflow-x-auto">
            <code>{chart}</code>
          </pre>
        ) : error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            Mermaid render error: {error}
          </div>
        ) : (
          <div
            className="mermaid flex justify-center min-h-[140px]"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        )}
      </div>
    </div>
  );
}
