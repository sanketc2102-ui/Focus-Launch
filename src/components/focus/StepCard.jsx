/**
 * StepCard
 *
 * Renders one ritual step. Stateless — all data flows through props.
 * The "active" focus stripe is a CSS left-border trick unique to the
 * blue and aurora themes (cream uses a subtle background shift instead).
 */

import { useRef, useEffect } from 'react';
import styles from './StepCard.module.css';

export default function StepCard({
  step,
  value,
  onChange,
  isActive,
  isDone,
  onNext,
  isFinal,
}) {
  const textareaRef = useRef(null);

  // Auto-focus textarea when step becomes active
  useEffect(() => {
    if (isActive && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isActive]);

  const cardClass = [
    styles.card,
    isActive ? styles.active : '',
    isDone   ? styles.done   : '',
  ].filter(Boolean).join(' ');

  return (
    <article className={cardClass} aria-current={isActive ? 'step' : undefined}>
      {/* Step header: number badge + label */}
      <div className={styles.header}>
        <div className={styles.numBadge} aria-hidden="true">
          {isDone ? <CheckIcon /> : <span>{step.id + 1}</span>}
        </div>
        <span className={styles.label}>{step.label}</span>
      </div>

      {/* Question */}
      <p className={styles.question}>{step.question}</p>

      {/* Answer textarea */}
      <textarea
        ref={textareaRef}
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(step.id, e.target.value)}
        placeholder={step.placeholder}
        rows={2}
        aria-label={step.question}
        disabled={isDone && !isActive}
      />

      {/* Why tag */}
      <p className={styles.why}>{step.why}</p>

      {/* Navigation */}
      {!isDone && (
        <div className={styles.navRow}>
          <button className={styles.nextBtn} onClick={onNext}>
            {isFinal ? (
              <>Ready to launch <RocketIcon /></>
            ) : (
              <>Next <ArrowIcon /></>
            )}
          </button>
        </div>
      )}
    </article>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  );
}
