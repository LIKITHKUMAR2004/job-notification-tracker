import React from 'react';
import styles from './NotFoundPage.module.css';

/**
 * 404 — never show a blank screen.
 */
export function NotFoundPage() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.subtext}>The page you are looking for does not exist.</p>
    </div>
  );
}
