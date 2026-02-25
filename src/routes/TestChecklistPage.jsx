import React, { useState, useEffect } from 'react';
import { getTestStatus, setTestItem, getPassedCount, resetTestStatus, TEST_IDS } from '../utils/testChecklist';
import styles from './TestChecklistPage.module.css';

const ITEMS = [
  { id: 'prefPersist', label: 'Preferences persist after refresh', tooltip: 'Set preferences in Settings, refresh page, confirm they are still filled.' },
  { id: 'matchScore', label: 'Match score calculates correctly', tooltip: 'Set role keywords in Settings, open Dashboard, verify job cards show match % and sort by Match Score.' },
  { id: 'showMatches', label: '"Show only matches" toggle works', tooltip: 'Enable "Show only jobs above my threshold" on Dashboard, confirm list filters by min score.' },
  { id: 'savePersist', label: 'Save job persists after refresh', tooltip: 'Save a job on Dashboard, go to Saved, refresh; job should still appear.' },
  { id: 'applyNewTab', label: 'Apply opens in new tab', tooltip: 'Click Apply on a job card; link should open in a new tab.' },
  { id: 'statusPersist', label: 'Status update persists after refresh', tooltip: 'Change a job status to Applied/Rejected/Selected, refresh; status should remain.' },
  { id: 'statusFilter', label: 'Status filter works correctly', tooltip: 'On Dashboard, choose a status in the Status dropdown; only jobs with that status should show.' },
  { id: 'digestTop10', label: 'Digest generates top 10 by score', tooltip: 'Generate digest on /digest; list should show up to 10 jobs sorted by match score.' },
  { id: 'digestPersist', label: 'Digest persists for the day', tooltip: 'Generate digest, refresh page; same digest should load without regenerating.' },
  { id: 'noConsoleErrors', label: 'No console errors on main pages', tooltip: 'Open Dashboard, Settings, Saved, Digest, Proof; check DevTools console for errors.' },
];

/**
 * Test checklist at /jt/07-test. State in jobTrackerTestStatus.
 */
export function TestChecklistPage() {
  const [status, setStatus] = useState(getTestStatus);

  useEffect(() => {
    setStatus(getTestStatus());
  }, []);

  const passed = getPassedCount();
  const total = TEST_IDS.length;
  const allDone = passed === total;

  const handleToggle = (id, checked) => {
    setTestItem(id, checked);
    setStatus(getTestStatus());
  };

  const handleReset = () => {
    resetTestStatus();
    setStatus(getTestStatus());
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Test Checklist</h1>

      <div className={styles.summary}>
        <p className={styles.summaryText}>Tests Passed: {passed} / {total}</p>
        {!allDone && (
          <p className={styles.warning}>Resolve all issues before shipping.</p>
        )}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.resetBtn}
          onClick={handleReset}
        >
          Reset Test Status
        </button>
      </div>

      <ul className={styles.list}>
        {ITEMS.map((item) => (
          <li key={item.id} className={styles.item}>
            <label className={styles.label}>
              <input
                type="checkbox"
                checked={!!status[item.id]}
                onChange={(e) => handleToggle(item.id, e.target.checked)}
                className={styles.checkbox}
              />
              <span className={styles.labelText}>{item.label}</span>
            </label>
            {item.tooltip && (
              <span className={styles.tooltip} title={item.tooltip}>
                How to test
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
