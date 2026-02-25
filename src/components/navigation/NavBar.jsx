import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/saved', label: 'Saved' },
  { to: '/digest', label: 'Digest' },
  { to: '/settings', label: 'Settings' },
  { to: '/proof', label: 'Proof' },
];

/**
 * Shared top navigation: Dashboard | Saved | Digest | Settings | Proof.
 * Active link: deep red underline. No flashy hover, no heavy shadows.
 * Mobile: hamburger with clean dropdown panel.
 */
export function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClassName = ({ isActive }) =>
    `${styles.link} ${isActive ? styles.linkActive : ''}`;

  return (
    <header className={styles.navBar} role="banner">
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo} end>
          Job Notification Tracker
        </NavLink>

        <nav className={styles.desktopNav} aria-label="Main">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={linkClassName}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Open menu"
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
      </div>

      <div
        className={`${styles.dropdown} ${menuOpen ? styles.dropdownOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className={styles.mobileNav} aria-label="Main">
          <NavLink
            to="/"
            className={linkClassName}
            end
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={linkClassName}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
