/**
 * useTimer
 *
 * Formats an elapsed-seconds integer into "M:SS" display string.
 * Pure utility hook so the FocusContext value stays compact.
 */

export function useTimer(elapsed) {
  const m = Math.floor(elapsed / 60);
  const s = elapsed % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
