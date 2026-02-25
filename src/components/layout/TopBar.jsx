import React from 'react';
import { StatusBadge } from '../ui/StatusBadge';
import styles from './TopBar.module.css';

/**
 * Top Bar: App name (left), Progress (center), Status badge (right)
 */
export function TopBar({ step = 1, totalSteps = 4, status = 'In Progress' }) {
  return (
    <header className={styles.topBar} role="banner">
      <div className={styles.left}>
        <span className={styles.appName}>Job Notification App</span>
      </div>
      <div className={styles.center}>
        <span className={styles.progress}>
          Step {step} / {totalSteps}
        </span>
      </div>
      <div className={styles.right}>
        <StatusBadge status={status} />
      </div>
    </header>
  );
}
