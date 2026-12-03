/**
 * Single source of motion breakpoints and per-breakpoint numbers. Components
 * and motion modules import from here so no magic number hides in a section.
 */

export const MOTION_QUERIES = {
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  tablet: "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  pin: "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  finePointer:
    "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

export type Breakpoint = "mobile" | "tablet" | "desktop";

export interface RevealMotion {
  /** Travel distance in px for the reveal pre-state. */
  distance: number;
  stagger: number;
  duration: number;
}

export const REVEAL_MOTION: Record<Breakpoint, RevealMotion> = {
  mobile: { distance: 16, stagger: 0.05, duration: 0.5 },
  tablet: { distance: 18, stagger: 0.06, duration: 0.6 },
  desktop: { distance: 24, stagger: 0.08, duration: 0.65 },
};

export interface ParallaxMotion {
  /** Multiplier applied to the `data-parallax` base amount. */
  factor: number;
  /** Hard ceiling on total travel, in percent of the element height. */
  maxPercent: number;
}

export const PARALLAX_MOTION: Record<Breakpoint, ParallaxMotion> = {
  mobile: { factor: 0.35, maxPercent: 6 },
  tablet: { factor: 0.6, maxPercent: 10 },
  desktop: { factor: 1, maxPercent: 18 },
};

export const SPLIT_TYPE: Record<Breakpoint, "none" | "lines" | "lines,words"> = {
  mobile: "none",
  tablet: "lines",
  desktop: "lines,words",
};

export const HOLO_MAX_DPR: Record<Breakpoint, number> = {
  mobile: 1.25,
  tablet: 1.5,
  desktop: 1.75,
};

export const HOLO_PARTICLE_COUNT: Record<Breakpoint, number> = {
  mobile: 900,
  tablet: 1800,
  desktop: 3200,
};

const MOBILE_QUERY = "(max-width: 767px)";
const TABLET_QUERY = "(min-width: 768px) and (max-width: 1023px)";

/** Current layout bucket. Client-only; call inside effects, not at module load. */
export function currentBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  if (window.matchMedia(MOBILE_QUERY).matches) return "mobile";
  if (window.matchMedia(TABLET_QUERY).matches) return "tablet";
  return "desktop";
}

/** Resolve the read hook's offset for the current layout bucket. */
export function revealAmount(variant: string): { x: number; y: number; scale: number } {
  const { distance } = REVEAL_MOTION[currentBreakpoint()];
  switch (variant) {
    case "left":
      return { x: -distance, y: 0, scale: 1 };
    case "right":
      return { x: distance, y: 0, scale: 1 };
    case "scale":
      return { x: 0, y: 0, scale: 0.94 };
    default:
      return { x: 0, y: distance, scale: 1 };
  }
}
