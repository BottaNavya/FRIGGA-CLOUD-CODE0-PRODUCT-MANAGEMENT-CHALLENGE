import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import {
  ExperienceReportPage,
  OverviewDashboardPage,
  ProblemResearchPage,
} from './pages/DiscoveryPages';
import { OpportunitiesPage, PrioritisationPage } from './pages/StrategyPages';
import { ProposalPage } from './pages/ProposalPages';
import {
  CompletePrdPage,
  DiagramsPage,
  PersonasPage,
  UserStoriesPage,
  WireframesPage,
} from './pages/PrdAndDesignPages';
import {
  MetricsPage,
  ReferencesPage,
  RoadmapPage,
  UsageReflectionPage,
} from './pages/DeliveryPages';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<OverviewDashboardPage />} />
          <Route path="/experience-report" element={<ExperienceReportPage />} />
          <Route path="/problem-research" element={<ProblemResearchPage />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/prioritisation" element={<PrioritisationPage />} />
          <Route path="/proposal-1" element={<ProposalPage proposalId={1} />} />
          <Route path="/proposal-2" element={<ProposalPage proposalId={2} />} />
          <Route path="/proposal-3" element={<ProposalPage proposalId={3} />} />
          <Route path="/prd" element={<CompletePrdPage />} />
          <Route path="/personas" element={<PersonasPage />} />
          <Route path="/user-stories" element={<UserStoriesPage />} />
          <Route path="/diagrams" element={<DiagramsPage />} />
          <Route path="/wireframes" element={<WireframesPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/metrics" element={<MetricsPage />} />
          <Route path="/usage-reflection" element={<UsageReflectionPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
