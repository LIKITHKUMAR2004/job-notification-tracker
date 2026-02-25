import React from 'react';
import styles from './Checkbox.module.css';

export function Checkbox({ id, label, checked, onChange, className = '' }) {
  const inputId = id ?? `cb-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <label className={`${styles.label} ${className}`} htmlFor={inputId}>
      <input
        id={inputId}
        type="checkbox"
        className={styles.input}
        checked={!!checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className={styles.text}>{label}</span>
    </label>
  );
}
