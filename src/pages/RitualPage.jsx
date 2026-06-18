/**
 * RitualPage  (route: "/")
 *
 * Composes the full ritual flow:
 *   Header → ProgressBar → StepCards → LaunchSection
 *
 * Consumes FocusContext for state; keeps no local state itself.
 * Scroll-into-view on step advance is handled inside StepCard.
 */

import { useRef, useEffect } from 'react';
import { useFocus } from '../contexts/FocusContext';
import { useTimer } from '../hooks/useTimer';
import ProgressBar from '../components/ui/ProgressBar';
import TimerBadge from '../components/ui/TimerBadge';
import StepCard from '../components/focus/StepCard';
import LaunchSection from '../components/focus/LaunchSection';
import styles from './RitualPage.module.css';

export default function RitualPage() {
  const {
    steps, answers, setAnswer,
    activeStep, doneSteps,
    advanceStep, completeFinal,
    progress, elapsed,
  } = useFocus();

  const timerDisplay = useTimer(elapsed);
  const launchRef = useRef(null);
  const allDone = doneSteps.size === steps.length;

  // Scroll to launch section when all steps complete
  useEffect(() => {
    if (allDone && launchRef.current) {
      launchRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [allDone]);

  function handleNext(stepId) {
    if (stepId < steps.length - 1) {
      advanceStep(stepId);
    } else {
      completeFinal();
    }
    // Scroll to next card or launch section
    setTimeout(() => {
      const nextId = stepId < steps.length - 1 ? `step-card-${stepId + 1}` : 'launch-section';
      const el = document.getElementById(nextId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }

  return (
    <div className={styles.page}>
      {/* Page header */}
      <header className={styles.header}>
        <h1 className={styles.title}>Focus Launch</h1>
        <p className={styles.subtitle}>90-second pre-session ritual · fill in, then ignite</p>
        <TimerBadge display={timerDisplay} />
      </header>

      <ProgressBar value={progress} />

      {/* Step cards */}
      <div className={styles.steps} role="list" aria-label="Ritual steps">
        {steps.map((step) => (
          <div
            key={step.id}
            id={`step-card-${step.id}`}
            role="listitem"
          >
            <StepCard
              step={step}
              value={answers[step.id]}
              onChange={setAnswer}
              isActive={activeStep === step.id && !doneSteps.has(step.id)}
              isDone={doneSteps.has(step.id)}
              onNext={() => handleNext(step.id)}
              isFinal={step.id === steps.length - 1}
            />
          </div>
        ))}
      </div>

      {/* Launch section — revealed after all steps done */}
      {allDone && (
        <div id="launch-section" ref={launchRef} className={styles.launchWrapper}>
          <LaunchSection />
        </div>
      )}
    </div>
  );
}
