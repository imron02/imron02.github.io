/**
 * Android-class browsers expose the Vibration API; iOS Safari does not, so
 * this is a silent no-op there. Keep the pulse short.
 */
export function pulseHaptic(): void {
  if (typeof navigator.vibrate !== "function" || navigator.maxTouchPoints === 0) return;
  navigator.vibrate(10);
}
