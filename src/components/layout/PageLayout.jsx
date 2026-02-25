import React from 'react';
import styles from './PageLayout.module.css';

/**
 * Global layout: Context Header → [Primary Workspace 70%] + [Secondary Panel 30%]
 * Children: use workspace / panel via props or composition.
 */
export function PageLayout({ children, workspace, panel }) {
  const content = children ?? (
    <>
      <div className={styles.workspace}>{workspace}</div>
      <aside className={styles.panel} aria-label="Step guidance">{panel}</aside>
    </>
  );

  return <main className={styles.layout}>{content}</main>;
}

export function Workspace({ children }) {
  return <div className={styles.workspace}>{children}</div>;
}

export function Panel({ children }) {
  return <aside className={styles.panel} aria-label="Step guidance">{children}</aside>;
}
