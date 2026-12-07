/**
 * Typewriter hook: types a value once when its node first enters view.
 * `data-typewriter` holds the final text; the node starts empty so the
 * aria-hidden animated layer never flashes the full copy before the engine
 * boots. The accessible source text lives outside this node and reserves the
 * block height, so typing causes no layout shift.
 */

const TYPEWRITER_INTERVAL_MS = 31;
const TYPEWRITER_START_DELAY_MS = 240;

interface TypewriterTimer {
  start: number;
  interval?: number;
}

/** Nodes that already typed, kept across reduced-motion re-inits. */
const typed = new WeakSet<HTMLElement>();

export function initTypewriter(): () => void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-typewriter]"));
  if (targets.length === 0) return () => {};

  const observers: IntersectionObserver[] = [];
  const timers = new Map<HTMLElement, TypewriterTimer>();

  for (const node of targets) {
    const finalText = node.dataset.typewriter ?? "";
    // A finished node never retypes after a breakpoint or reduced-motion toggle.
    if (typed.has(node)) {
      node.textContent = finalText;
      continue;
    }

    node.textContent = "";
    // The text node itself has no area, so watch the full-height layer around it.
    const observed = node.closest<HTMLElement>("[data-typewriter-layer]") ?? node;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          typed.add(node);
          // Let the parent reveal fade settle before the first character lands.
          const start = window.setTimeout(() => {
            let index = 0;
            const timer = window.setInterval(() => {
              index += 1;
              node.textContent = finalText.slice(0, index);
              if (index >= finalText.length) {
                window.clearInterval(timer);
                timers.delete(node);
              }
            }, TYPEWRITER_INTERVAL_MS);
            const pending = timers.get(node);
            if (pending) pending.interval = timer;
            else timers.set(node, { start: 0, interval: timer });
          }, TYPEWRITER_START_DELAY_MS);
          timers.set(node, { start });
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(observed);
    observers.push(observer);
  }

  return () => {
    for (const observer of observers) observer.disconnect();
    for (const timer of timers.values()) {
      window.clearTimeout(timer.start);
      if (timer.interval !== undefined) window.clearInterval(timer.interval);
    }
  };
}
