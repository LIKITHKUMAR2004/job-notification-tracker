import React from 'react';
import styles from './Select.module.css';

/**
 * Select — same border, radius, focus as Input. Design system only.
 */
export function Select({ label, id, options, className = '', ...rest }) {
  const selectId = id ?? `select-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={styles.select}
        {...rest}
      >
        {options.map(({ value, label: optLabel }) => (
          <option key={value} value={value}>
            {optLabel}
          </option>
        ))}
      </select>
    </div>
  );
}
