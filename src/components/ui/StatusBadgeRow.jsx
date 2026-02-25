import React from 'react';
import { StatusBadge } from './StatusBadge';
import styles from './StatusBadgeRow.module.css';

/**
 * Shows all Top Bar status badge variants: Not Started | In Progress | Shipped
 */
export function StatusBadgeRow() {
  return (
    <div className={styles.wrapper}>
      <StatusBadge status="Not Started" />
      <StatusBadge status="In Progress" />
      <StatusBadge status="Shipped" />
    </div>
  );
}
