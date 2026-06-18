/**
 * ProgressBar
 *
 * Thin animated bar at the top of the ritual form.
 * Value is 0–1 float from FocusContext.progress.
 */

import styles from './ProgressBar.module.css';

export default function ProgressBar({ value }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);

  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Ritual completion"
    >
      <div className={styles.fill} style={{ width: `${pct}%` }} />
    </div>
  );
}
