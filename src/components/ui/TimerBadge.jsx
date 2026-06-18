/**
 * TimerBadge
 *
 * Pill showing elapsed time since the ritual started.
 * Receives a formatted string from the useTimer hook.
 */

import styles from './TimerBadge.module.css';

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

export default function TimerBadge({ display }) {
  return (
    <div className={styles.badge} aria-label={`Elapsed time: ${display}`}>
      <ClockIcon />
      <span>{display}</span>
    </div>
  );
}
