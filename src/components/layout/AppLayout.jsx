import React from 'react';
import { Outlet } from 'react-router-dom';
import { NavBar } from '../navigation/NavBar';
import styles from './AppLayout.module.css';

/**
 * Shared shell: Top Navigation Bar + route content. No full page reloads.
 */
export function AppLayout() {
  return (
    <div className={styles.layout}>
      <NavBar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
