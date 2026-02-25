import React from 'react';
import styles from './ColorPalette.module.css';

const ITEMS = [
  { key: 'bg', label: 'Background', var: '--color-bg', value: '#F7F6F3', swatch: styles.swatchBg },
  { key: 'text', label: 'Primary text', var: '--color-text', value: '#111111', swatch: styles.swatchText },
  { key: 'accent', label: 'Accent', var: '--color-accent', value: '#8B0000', swatch: styles.swatchAccent },
  { key: 'success', label: 'Success', var: '--color-success', value: '#4a5d4a', swatch: styles.swatchSuccess },
  { key: 'warning', label: 'Warning', var: '--color-warning', value: '#8a7a4a', swatch: styles.swatchWarning },
];

/**
 * Displays design system color palette. All colors visible in app.
 */
export function ColorPalette() {
  return (
    <div className={styles.wrapper}>
      {ITEMS.map(({ key, label, value, swatch }) => (
        <div key={key} className={styles.row}>
          <div className={`${styles.swatch} ${swatch}`} aria-hidden="true" />
          <span className={styles.label}>{label}</span>
          <span className={styles.hex}>{value}</span>
        </div>
      ))}
    </div>
  );
}
