import React, { useMemo, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { NAV_SECTIONS, ALL_ROUTES } from '../data/navigation';

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const location = useLocation();

  const currentIdx = ALL_ROUTES.findIndex((r) => r.path === location.pathname);
  const currentRoute = ALL_ROUTES[currentIdx] || ALL_ROUTES[0];
  const prevRoute = currentIdx > 0 ? ALL_ROUTES[currentIdx - 1] : null;
  const nextRoute = currentIdx >= 0 && currentIdx < ALL_ROUTES.length - 1 ? ALL_ROUTES[currentIdx + 1] : null;

  const filteredSections = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return NAV_SECTIONS;
    return NAV_SECTIONS.map((sec) => ({
      ...sec,
      items: sec.items.filter(
        (item) => item.title.toLowerCase().includes(q) || item.short.toLowerCase().includes(q)
      ),
    })).filter((sec) => sec.items.length > 0);
  }, [navSearch]);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white border-r border-slate-200">
      <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-sm shadow-sm">
          C0
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-bold text-slate-900">Code0 PM Challenge</div>
          <div className="truncate text-xs text-slate-500">Frigga Cloud Labs · Botta Navya</div>
        </div>
      </div>

      <div className="p-3 border-b border-slate-100">
        <div className="relative">
          <Icons.Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Filter pages..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {filteredSections.map((section) => (
          <div key={section.group}>
            <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {section.group}
            </div>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const IconComp = Icons[item.icon] || Icons.FileText;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border border-blue-100'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`
                    }
                  >
                    <IconComp className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.title}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-3 bg-slate-50/70">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Extension Inspected</span>
          <span className="font-mono font-semibold text-slate-700">frigga.code0 v2.3.0</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur px-4 sm:px-8 py-3">
          <div className="mx-auto max-w-6xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                aria-label="Open navigation"
              >
                <Icons.Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Frigga Cloud Labs</span>
                  <span>/</span>
                  <span className="truncate font-medium text-slate-700">{currentRoute.title}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                PRD Ready · ImpactLens
              </span>
              <Link
                to="/prd"
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                View PRD
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>

        <footer className="border-t border-slate-200 bg-white px-4 sm:px-8 py-4">
          <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {prevRoute && (
                <Link
                  to={prevRoute.path}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Icons.ArrowLeft className="h-3.5 w-3.5" />
                  {prevRoute.short}
                </Link>
              )}
            </div>
            <div className="text-xs text-slate-500">
              Submitted by <strong className="text-slate-700">Botta Navya</strong> · Product Management Intern Candidate
            </div>
            <div className="flex items-center gap-3">
              {nextRoute && (
                <Link
                  to={nextRoute.path}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                >
                  {nextRoute.short}
                  <Icons.ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
