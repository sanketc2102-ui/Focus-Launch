/**
 * Navbar
 *
 * Top bar: logo, page links (React Router), theme picker, dark mode toggle.
 * Kept thin — all theme/dark logic lives in ThemeContext.
 */

import { NavLink } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import styles from './Navbar.module.css';

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

export default function Navbar() {
  const { themeId, setTheme, isDark, toggleDark, themes } = useTheme();

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        {/* Logo / brand */}
        <NavLink to="/" className={styles.brand} aria-label="Focus Launch home">
          <span className={styles.brandIcon}>🚀</span>
          <span className={styles.brandName}>Focus Launch</span>
        </NavLink>

        {/* Page nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            Ritual
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            About
          </NavLink>
        </nav>

        {/* Controls */}
        <div className={styles.controls}>
          {/* Theme switcher */}
          <div className={styles.themeGroup} role="group" aria-label="Choose theme">
            {Object.values(themes).map((t) => (
              <button
                key={t.id}
                className={`${styles.themeBtn} ${themeId === t.id ? styles.themeBtnActive : ''}`}
                onClick={() => setTheme(t.id)}
                title={t.label}
                aria-pressed={themeId === t.id}
              >
                <span className={`${styles.themeDot} ${styles[`dot_${t.id}`]}`} />
                <span className={styles.themeLabel}>{t.label}</span>
              </button>
            ))}
          </div>

          {/* Dark mode toggle */}
          <button
            className={styles.darkBtn}
            onClick={toggleDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
