import React from 'react';
import styles from './StatusBadge.module.css';

const STATUS_MAP = {
  'Not Started': 'neutral',
  'In Progress': 'progress',
  Shipped: 'success',
};

/**
 * Status badge for Top Bar. Not Started / In Progress / Shipped.
 */
export function StatusBadge({ status = 'In Progress' }) {
  const variant = STATUS_MAP[status] ?? 'neutral';
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {status}
    </span>
  );
}
