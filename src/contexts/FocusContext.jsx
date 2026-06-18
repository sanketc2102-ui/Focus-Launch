/**
 * FocusContext
 *
 * Owns all ritual state: answers, active step, completion, elapsed timer.
 * Kept separate from ThemeContext so either can change without re-rendering
 * the entire tree unnecessarily.
 */

import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const FocusContext = createContext(null);

export const STEPS = [
  {
    id: 0,
    label: 'The Mission',
    question: "What's the one thing you're tackling right now?",
    placeholder: 'e.g. Write the intro section of the proposal…',
    why: 'Single task = single focus. No multitasking allowed here.',
  },
  {
    id: 1,
    label: 'Victory Condition',
    question: 'What does "done" actually look like?',
    placeholder: 'e.g. A complete 300-word intro with a clear hook…',
    why: 'A concrete finish line beats a fuzzy goal every time.',
  },
  {
    id: 2,
    label: 'The Villain',
    question: "What's most likely to derail you — inside or outside your head?",
    placeholder: 'e.g. Phone pings, checking email, brain fog after lunch…',
    why: 'Name the enemy and it loses half its power.',
  },
  {
    id: 3,
    label: 'The Counter-Move',
    question: 'If that villain shows up, I will…',
    placeholder: 'e.g. Put phone face-down, take one breath, reread my mission…',
    why: "Pre-loaded responses double follow-through (Gollwitzer's research).",
  },
  {
    id: 4,
    label: 'First Move',
    question: "What's the tiny action you do in the next 60 seconds?",
    placeholder: 'e.g. Open the doc and write the first sentence, even badly…',
    why: 'Starting small beats staring at a blank page forever.',
  },
];

const INITIAL_ANSWERS = STEPS.reduce((acc, s) => ({ ...acc, [s.id]: '' }), {});

export function FocusProvider({ children }) {
  const [answers, setAnswers]       = useState(INITIAL_ANSWERS);
  const [activeStep, setActiveStep] = useState(0);
  const [doneSteps, setDoneSteps]   = useState(new Set());
  const [launched, setLaunched]     = useState(false);
  const [elapsed, setElapsed]       = useState(0);     // seconds
  const timerRef                    = useRef(null);
  const startRef                    = useRef(Date.now());

  // Start timer on mount, stop on launch
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (launched) clearInterval(timerRef.current);
  }, [launched]);

  const setAnswer = useCallback((stepId, value) => {
    setAnswers((prev) => ({ ...prev, [stepId]: value }));
  }, []);

  const advanceStep = useCallback((stepId) => {
    setDoneSteps((prev) => new Set([...prev, stepId]));
    if (stepId < STEPS.length - 1) {
      setActiveStep(stepId + 1);
    }
  }, []);

  const completeFinal = useCallback(() => {
    setDoneSteps((prev) => new Set([...prev, STEPS.length - 1]));
  }, []);

  const launch = useCallback(() => {
    setLaunched(true);
  }, []);

  const reset = useCallback(() => {
    setAnswers(INITIAL_ANSWERS);
    setActiveStep(0);
    setDoneSteps(new Set());
    setLaunched(false);
    setElapsed(0);
    startRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
  }, []);

  const progress = doneSteps.size / STEPS.length;

  return (
    <FocusContext.Provider
      value={{
        steps: STEPS,
        answers,
        setAnswer,
        activeStep,
        doneSteps,
        advanceStep,
        completeFinal,
        launched,
        launch,
        reset,
        elapsed,
        progress,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}

export function useFocus() {
  const ctx = useContext(FocusContext);
  if (!ctx) throw new Error('useFocus must be used inside <FocusProvider>');
  return ctx;
}
