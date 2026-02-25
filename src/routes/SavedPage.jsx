import React, { useMemo, useState } from 'react';
import { JOBS } from '../data/jobs';
import { getSavedJobIds } from '../utils/savedJobs';
import { JobCard } from '../components/jobs';
import { EmptyState, Toast } from '../components/ui';
import styles from './SavedPage.module.css';

/**
 * Saved — jobs from localStorage. Status tracking. Persists after reload.
 */
export function SavedPage() {
  const [refresh, setRefresh] = useState(0);
  const [toast, setToast] = useState(null);
  const savedJobs = useMemo(() => {
    const ids = getSavedJobIds();
    return JOBS.filter((j) => ids.includes(j.id));
  }, [refresh]);

  if (savedJobs.length === 0) {
    return (
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Saved</h1>
        <EmptyState
          title="No saved jobs yet"
          description="Jobs you save will appear here for quick access."
        />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Saved</h1>
      <p className={styles.subtext}>{savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved.</p>
      <div className={styles.list}>
        {savedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onSaveChange={() => setRefresh((r) => r + 1)}
            onStatusChange={() => setRefresh((r) => r + 1)}
            onShowToast={setToast}
          />
        ))}
      </div>
      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
