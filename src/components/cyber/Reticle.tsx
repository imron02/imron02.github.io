import { useEffect, useRef } from "react";
import { MOTION_QUERIES } from "../../lib/motion/config";

/** Pointer-fine cursor ring. Decorative, so it stays hidden on touch or reduce. */
export default function Reticle() {
  const reticleRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reticle = reticleRef.current;
    const ring = ringRef.current;
    if (!reticle || !ring) return;

    const media = window.matchMedia(MOTION_QUERIES.finePointer);
    const hide = () => {
      reticle.style.visibility = "";
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      reticle.style.translate = `${event.clientX}px ${event.clientY}px`;
      reticle.style.visibility = "visible";

      const target = event.target instanceof Element ? event.target : null;
      const hot = Boolean(target?.closest("a, button, [data-magnetic], [data-tilt]"));
      ring.classList.toggle("scale-150", hot);
      ring.classList.toggle("border-neon-primary/80", hot);
    };

    media.addEventListener("change", hide);
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      media.removeEventListener("change", hide);
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div
      ref={reticleRef}
      className="pointer-events-none invisible fixed top-0 left-0 z-95 hidden select-none motion-safe:transition-[translate] motion-safe:duration-150 motion-safe:ease-out md:block"
      aria-hidden="true"
    >
      <span
        ref={ringRef}
        className="-mt-3 -ml-3 block size-6 rounded-full border border-neon-secondary/50 shadow-[0_0_16px_var(--color-glow-neon-secondary)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out"
      />
      <span className="absolute top-0 left-0 -mt-0.5 -ml-0.5 block size-1 rounded-full bg-neon-primary shadow-[0_0_10px_var(--color-glow-neon-primary)]" />
    </div>
  );
}
