import { useEffect } from "react";
import { loadMotion } from "./loadMotion";

export function useMotion(enabled = true): void {
  useEffect(() => {
    if (!enabled) {
      document.documentElement.removeAttribute("data-motion");
      return;
    }
    let cancelled = false;
    let destroy: (() => void) | undefined;

    const start = async () => {
      try {
        const { initMotion, destroyMotion } = await loadMotion();
        if (cancelled) return;
        destroy = destroyMotion;
        initMotion();
      } catch (error) {
        if (cancelled) return;
        destroy?.();
        document.documentElement.removeAttribute("data-motion");
        console.warn("Unable to initialize page motion.", error);
      }
    };

    const supportsIdle = typeof window.requestIdleCallback === "function";
    const idle = supportsIdle
      ? window.requestIdleCallback(() => void start(), { timeout: 1000 })
      : window.setTimeout(() => void start(), 0);
    return () => {
      cancelled = true;
      if (supportsIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      destroy?.();
    };
  }, [enabled]);
}
