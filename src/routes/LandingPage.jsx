import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui';
import styles from './LandingPage.module.css';

/**
 * Landing (/) — Headline, subtext, CTA to /settings.
 */
export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.headline}>Stop Missing The Right Jobs.</h1>
      <p className={styles.subtext}>
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Button onClick={() => navigate('/settings')}>Start Tracking</Button>
    </div>
  );
}
