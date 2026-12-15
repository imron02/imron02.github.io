import { ScrollTrigger, registerMotionPlugins } from "./plugins";
import { prefersReducedMotion } from "../reduceMotion";
import { MOTION_QUERIES } from "./config";
import { initCounters } from "./counters";
import { initPointerEffects } from "./pointer";
import { initReveal, initScramble } from "./reveal";
import { initScroll } from "./scroll";
import { initSplit } from "./split";
import { initTypewriter } from "./typewriter";

export { Flip } from "./plugins";

/**
 * Single motion entry point for the whole page, mounted once from `App` through
 * `useMotion()`. It registers the plugins, arms the shared hooks (reveal, mask,
 * scramble, counters), and lets each scroll/split module own its breakpoint
 * contexts. Under `prefers-reduced-motion: reduce` it drops the pre-paint flag
 * and returns before registering a single trigger.
 */

declare global {
  interface Window {
    __motionReady?: boolean;
    /** Dev-only inspection handle for verification scripts. */
    __motion?: { triggers: () => ScrollTrigger[]; reinit: () => void };
  }
}

let coreCleanups: Array<() => void> = [];
let localizedTextCleanups: Array<() => void> = [];
let reduceMedia: MediaQueryList | null = null;

const onReduceChange = (event: MediaQueryListEvent): void => {
  if (event.matches) {
    teardownMotion();
    document.documentElement.removeAttribute("data-motion");
    for (const node of document.querySelectorAll<HTMLElement>(
      "[data-reveal], [data-reveal-mask]",
    )) {
      node.style.removeProperty("opacity");
      node.style.removeProperty("transform");
      node.style.removeProperty("clip-path");
    }
    return;
  }
  initMotion();
};

export function stopLocalizedTextMotion(): void {
  for (const cleanup of localizedTextCleanups) cleanup();
  localizedTextCleanups = [];
}

export function syncLocalizedTextMotion(): void {
  if (coreCleanups.length === 0 || prefersReducedMotion()) return;
  if (localizedTextCleanups.length === 0) {
    localizedTextCleanups = [initScramble(), initSplit(refreshMotion), initTypewriter()];
  }
  refreshMotion();
}

/** Kill every hook and trigger but keep the reduce listener bound. */
function teardownMotion(): void {
  stopLocalizedTextMotion();
  for (const cleanup of coreCleanups) cleanup();
  coreCleanups = [];
  for (const trigger of ScrollTrigger.getAll()) trigger.kill();
  window.__motionReady = false;
  if (import.meta.env.DEV) window.__motion = undefined;
}

export function initMotion(): void {
  if (coreCleanups.length > 0) return;

  const root = document.documentElement;
  if (!reduceMedia) {
    reduceMedia = window.matchMedia(MOTION_QUERIES.reduce);
    reduceMedia.addEventListener("change", onReduceChange);
  }

  if (prefersReducedMotion()) {
    root.removeAttribute("data-motion");
    return;
  }

  registerMotionPlugins();
  ScrollTrigger.config({ ignoreMobileResize: true });
  root.setAttribute("data-motion", "js");
  window.__motionReady = true;
  coreCleanups = [initReveal(), initCounters(), initScroll(), initPointerEffects()];
  syncLocalizedTextMotion();

  if (import.meta.env.DEV) {
    window.__motion = {
      triggers: () => ScrollTrigger.getAll(),
      reinit: () => {
        destroyMotion();
        initMotion();
      },
    };
  }
}

export function refreshMotion(): void {
  if (coreCleanups.length === 0) return;
  ScrollTrigger.refresh();
}

export function destroyMotion(): void {
  teardownMotion();
  reduceMedia?.removeEventListener("change", onReduceChange);
  reduceMedia = null;
}
