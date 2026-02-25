import React from 'react';
import styles from './ProofPage.module.css';

/**
 * Proof — placeholder for artifact collection. Simple heading and muted subtext.
 */
export function ProofPage() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Proof</h1>
      <p className={styles.subtext}>
        Artifact collection and proof of work will be built in a later step.
      </p>
    </div>
  );
}
