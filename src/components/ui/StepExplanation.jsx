import React from 'react';
import styles from './StepExplanation.module.css';

/**
 * Secondary Panel: Step explanation. Clear purpose, no hype language.
 */
export function StepExplanation({ title, children }) {
  return (
    <div className={styles.wrapper}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
