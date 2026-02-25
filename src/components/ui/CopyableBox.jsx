import React, { useState } from 'react';
import styles from './CopyableBox.module.css';

/**
 * Copyable prompt/code block for Secondary Panel. Buttons styled consistently.
 */
export function CopyableBox({ text, label = 'Prompt' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text ?? '').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <pre className={styles.box}>{text ?? ''}</pre>
      <button
        type="button"
        className={styles.copyButton}
        onClick={handleCopy}
        aria-label={copied ? 'Copied' : 'Copy to clipboard'}
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
