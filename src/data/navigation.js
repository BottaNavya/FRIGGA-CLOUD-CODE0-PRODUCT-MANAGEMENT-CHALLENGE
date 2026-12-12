export const NAV_SECTIONS = [
  {
    group: 'Executive & Discovery',
    items: [
      { path: '/', title: 'Overview Dashboard', short: 'Overview', icon: 'LayoutDashboard' },
      { path: '/experience-report', title: 'Product Experience Report', short: 'Product Report', icon: 'FileSearch' },
      { path: '/problem-research', title: 'Developer Problem Research', short: 'Problem Research', icon: 'BookOpen' },
    ],
  },
  {
    group: 'Strategy & Prioritisation',
    items: [
      { path: '/opportunities', title: 'Product Opportunities (15)', short: 'Opportunities', icon: 'Lightbulb' },
      { path: '/prioritisation', title: 'Feature Prioritisation', short: 'RICE & Matrix', icon: 'BarChart3' },
    ],
  },
  {
    group: 'Feature Proposals',
    items: [
      { path: '/proposal-1', title: 'Feature Proposal 1 (ImpactLens)', short: 'Proposal 1', icon: 'Sparkles' },
      { path: '/proposal-2', title: 'Feature Proposal 2 (Arch Viz)', short: 'Proposal 2', icon: 'Layers' },
      { path: '/proposal-3', title: 'Feature Proposal 3 (Verify Ledger)', short: 'Proposal 3', icon: 'ShieldCheck' },
    ],
  },
  {
    group: 'PRD & Specifications',
    items: [
      { path: '/prd', title: 'Complete PRD (ImpactLens)', short: 'Complete PRD', icon: 'FileText' },
      { path: '/personas', title: 'User Personas', short: 'Personas', icon: 'Users' },
      { path: '/user-stories', title: 'User Stories', short: 'User Stories', icon: 'ListChecks' },
      { path: '/diagrams', title: 'Workflow Diagrams', short: 'Diagrams', icon: 'GitBranch' },
      { path: '/wireframes', title: 'UI Wireframes', short: 'Wireframes', icon: 'Monitor' },
    ],
  },
  {
    group: 'Delivery & Evidence',
    items: [
      { path: '/roadmap', title: 'Implementation Roadmap', short: 'Roadmap', icon: 'CalendarRange' },
      { path: '/metrics', title: 'Success Metrics', short: 'KPIs & Metrics', icon: 'TrendingUp' },
      { path: '/usage-reflection', title: 'Code0 Usage Reflection', short: 'Usage Reflection', icon: 'Terminal' },
      { path: '/references', title: 'References and Sources', short: 'References', icon: 'Link2' },
    ],
  },
];

export const ALL_ROUTES = NAV_SECTIONS.flatMap((section) => section.items);
