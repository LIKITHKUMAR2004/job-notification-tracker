import React from 'react';
import styles from './EmptyState.module.css';

/**
 * Empty states must guide next action. Never leave blank screens.
 */
export function EmptyState({ title, description, action }) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
