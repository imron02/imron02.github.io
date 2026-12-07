import { useEffect } from "react";
import { isFeedbackEnabled } from "../lib/feedback/preference";

/**
 * One delegated click listener covers mouse, touch, and keyboard activation.
 * Only real controls opt in, so blank-space clicks stay silent.
 */
const CONTROL_SELECTOR = [
  "a[href]",
  "button",
  '[role="button"]',
  "summary",
  'input[type="button"]',
  'input[type="submit"]',
].join(", ");

const COOLDOWN_MS = 50;

export function useInteractionFeedback(): void {
  useEffect(() => {
    let last = 0;

    const onClick = (event: MouseEvent): void => {
      if (!isFeedbackEnabled()) return;

      const target = event.target instanceof Element ? event.target : null;
      const control = target?.closest<HTMLElement>(CONTROL_SELECTOR);
      if (!control) return;
      if (control.closest("[data-no-feedback]")) return;
      if (control.getAttribute("aria-disabled") === "true") return;
      if (control.matches(":disabled")) return;

      const now = performance.now();
      if (now - last < COOLDOWN_MS) return;
      last = now;

      void import("../lib/feedback/effects").then(({ playClick, pulseHaptic }) => {
        playClick();
        pulseHaptic();
      });
    };

    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, []);
}
