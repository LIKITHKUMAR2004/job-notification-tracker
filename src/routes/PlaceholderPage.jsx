import React from 'react';
import styles from './PlaceholderPage.module.css';

const SUBTEXT = 'This section will be built in the next step.';

/**
 * Placeholder for each route: large serif heading (page name) + muted subtext only.
 */
export function PlaceholderPage({ pageName }) {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>{pageName}</h1>
      <p className={styles.subtext}>{SUBTEXT}</p>
    </div>
  );
}
