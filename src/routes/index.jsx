import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { LandingPage } from './LandingPage';
import { SettingsPage } from './SettingsPage';
import { DashboardPage } from './DashboardPage';
import { SavedPage } from './SavedPage';
import { DigestPage } from './DigestPage';
import { ProofPage } from './ProofPage';
import { TestChecklistPage } from './TestChecklistPage';
import { ShipPage } from './ShipPage';
import { NotFoundPage } from './NotFoundPage';

/**
 * Job Notification Tracker — route shell. No dataset, no matching, no backend.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="saved" element={<SavedPage />} />
        <Route path="digest" element={<DigestPage />} />
        <Route path="proof" element={<ProofPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="jt" element={<AppLayout />}>
        <Route path="07-test" element={<TestChecklistPage />} />
        <Route path="08-ship" element={<ShipPage />} />
      </Route>
    </Routes>
  );
}
