import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui';
import { allPassed } from '../utils/testChecklist';
import styles from './ShipPage.module.css';

/**
 * /jt/08-ship — locked until all 10 tests are checked.
 */
export function ShipPage() {
  const navigate = useNavigate();
  const canShip = allPassed();

  if (!canShip) {
    return (
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Ship</h1>
        <div className={styles.locked}>
          <p className={styles.lockedText}>Complete all tests before shipping.</p>
          <Button variant="primary" onClick={() => navigate('/jt/07-test')}>
            Go to Test Checklist
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Ship</h1>
      <div className={styles.unlocked}>
        <p className={styles.unlockedText}>All tests passed. Ready to ship.</p>
      </div>
    </div>
  );
}
