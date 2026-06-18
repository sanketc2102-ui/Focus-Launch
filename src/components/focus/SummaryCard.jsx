/**
 * SummaryCard
 *
 * Displays the completed ritual answers as a clean recap before launch.
 * Used in the launch section so the user reads back their mission.
 */

import styles from './SummaryCard.module.css';

export default function SummaryCard({ steps, answers }) {
  return (
    <div className={styles.card} aria-label="Session summary">
      {steps.map((step) => {
        const val = (answers[step.id] || '').trim() || '—';
        return (
          <div key={step.id} className={styles.item}>
            <span className={styles.label}>{step.label}</span>
            <p className={styles.value}>{val}</p>
          </div>
        );
      })}
    </div>
  );
}
