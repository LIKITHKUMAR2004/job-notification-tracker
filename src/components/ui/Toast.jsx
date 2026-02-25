import React, { useEffect } from 'react';
import styles from './Toast.module.css';

/**
 * Non-blocking toast. Auto-disappear. Premium styling.
 */
export function Toast({ message, onDismiss, duration = 3000 }) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss?.(), duration);
    return () => clearTimeout(t);
  }, [duration, onDismiss]);

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      {message}
    </div>
  );
}
