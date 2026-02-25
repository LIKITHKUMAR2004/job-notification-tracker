import React from 'react';
import styles from './Card.module.css';

/**
 * Clean cards, subtle border, no drop shadows. Predictable, no crowding.
 */
export function Card({ children, className = '', ...rest }) {
  return (
    <div className={`${styles.card} ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`${styles.header} ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }) {
  return <div className={`${styles.body} ${className}`}>{children}</div>;
}
