import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { REDUCED_MOTION_QUERY } from "../../lib/reduceMotion";
import type { HoloCoreHandle } from "../../three/HoloCore";
import HoloCoreFallback from "./HoloCoreFallback";

export interface HoloCoreProps {
  className?: string;
}

export default function HoloCore({ className }: HoloCoreProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const motion = window.matchMedia(REDUCED_MOTION_QUERY);
    let globe: HoloCoreHandle | undefined;
    const load = new AbortController();
    let frame = 0;
    let hasRendered = false;

    const sync = () => {
      frame = 0;
      if (!globe) return;

      const { top, bottom, width, height } = container.getBoundingClientRect();
      const viewport = window.innerHeight;
      const visible = bottom > 0 && top < viewport && !document.hidden;
      if (!visible) {
        globe.setRunning(false);
        return;
      }

      const scroll = window.scrollY;
      const center = scroll + top + height / 2;
      const globeHalfHeight = Math.min(width, height) * 0.43;
      // Leave the globe flat until the sphere is in view, then lift through its exit.
      const start = Math.max(0, center + globeHalfHeight - viewport);
      const end = Math.max(start + 1, center - viewport * 0.1);
      const progress = Math.max(0, Math.min(1, (scroll - start) / (end - start)));
      globe.setProgress(motion.matches ? 0 : progress);
      globe.setRotating(!motion.matches);
      globe.setRunning(!motion.matches);

      if (!hasRendered) {
        if (globe.hasRendered()) {
          hasRendered = true;
          setReady(true);
        } else {
          scheduleSync();
        }
      }
    };

    const scheduleSync = () => {
      if (globe && !frame) frame = window.requestAnimationFrame(sync);
    };

    const resize = () => {
      globe?.resize();
      scheduleSync();
    };

    const onVisibility = () => {
      if (document.hidden) globe?.setRunning(false);
      else scheduleSync();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      const lostGlobe = globe;
      globe = undefined;
      lostGlobe?.dispose();
      setReady(false);
    };

    const start = async () => {
      try {
        const { createHoloCore } = await import("../../three/HoloCore");
        if (load.signal.aborted) return;

        globe = await createHoloCore(mount, load.signal);
        if (!globe) return;
        globe.canvas.addEventListener("webglcontextlost", onContextLost, { once: true });
        resize();
      } catch (error) {
        if (load.signal.aborted) return;
        globe?.dispose();
        globe = undefined;
        mount.replaceChildren();
        console.warn("Unable to initialize the globe.", error);
      }
    };

    const loadObserver = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      loadObserver.disconnect();
      void start();
    });
    loadObserver.observe(container);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", scheduleSync);

    return () => {
      load.abort();
      window.cancelAnimationFrame(frame);
      loadObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", scheduleSync);
      globe?.canvas.removeEventListener("webglcontextlost", onContextLost);
      globe?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-holo
      aria-hidden="true"
      className={cn("relative isolate h-dvh overflow-hidden bg-surface", className)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-surface-elevated),var(--color-bg)_75%)]" />
      {!ready && <HoloCoreFallback />}
      <div
        ref={mountRef}
        className={cn("pointer-events-none absolute inset-0", ready ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}
