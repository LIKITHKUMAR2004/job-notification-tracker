import React from 'react';
import styles from './ProofFooter.module.css';

/* Requirement: Checklist style — □ UI Built □ Logic Working □ Test Passed □ Deployed (all unchecked by default) */
const DEFAULT_ITEMS = [
  { id: 'ui', label: 'UI Built', done: false },
  { id: 'logic', label: 'Logic Working', done: false },
  { id: 'test', label: 'Test Passed', done: false },
  { id: 'deployed', label: 'Deployed', done: false },
];

/**
 * Proof Footer: Checklist style. □ UI Built, □ Logic Working, □ Test Passed, □ Deployed.
 */
export function ProofFooter({ items = DEFAULT_ITEMS }) {
  return (
    <footer className={styles.footer} role="contentinfo">
      <ul className={styles.list} aria-label="Proof checklist">
        {items.map(({ id, label, done }) => (
          <li key={id} className={styles.item}>
            <span className={styles.checkbox} aria-hidden="true">
              {done ? '☑' : '☐'}
            </span>
            <span className={done ? styles.done : undefined}>{label}</span>
          </li>
        ))}
      </ul>
    </footer>
  );
}
