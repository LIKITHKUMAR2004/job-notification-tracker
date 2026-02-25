import React from 'react';
import styles from './Slider.module.css';

export function Slider({ label, id, min = 0, max = 100, value, onChange, className = '' }) {
  const inputId = id ?? `slider-${Math.random().toString(36).slice(2, 9)}`;
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div className={styles.header}>
        {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
        <span className={styles.value}>{value}</span>
      </div>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
        className={styles.slider}
      />
    </div>
  );
}
