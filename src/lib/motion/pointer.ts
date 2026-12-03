import { MOTION_QUERIES } from "./config";
import { gsap } from "./plugins";

/**
 * Pointer-owned hooks: 3D tilt, magnetic pull, and the legacy 3px lift.
 * Everything here is pointer-fine only, so touch devices and reduced-motion
 * visitors get the untouched layout.
 */

type Quick = gsap.QuickToFunc;

interface MagneticState {
  xTo: Quick;
  yTo: Quick;
  el: HTMLElement;
}

interface TiltState {
  xTo: Quick;
  yTo: Quick;
  glare: HTMLElement;
  el: HTMLElement;
}

function makeGlare(el: HTMLElement): HTMLElement {
  const glare = document.createElement("span");
  glare.dataset.tiltGlare = "true";
  glare.setAttribute("aria-hidden", "true");
  glare.style.cssText = [
    "position:absolute",
    "inset:0",
    "pointer-events:none",
    "border-radius:inherit",
    "opacity:0",
    "transition:opacity 220ms ease",
    "background:radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), color-mix(in srgb, var(--color-neon-secondary) 34%, transparent), transparent 62%)",
    "mix-blend-mode:screen",
  ].join(";");
  el.appendChild(glare);
  return glare;
}

export function initPointerEffects(): () => void {
  const media = gsap.matchMedia();
  media.add(MOTION_QUERIES.finePointer, bindPointerEffects);
  return () => media.revert();
}

function bindPointerEffects(): () => void {
  const magneticCache = new WeakMap<HTMLElement, MagneticState>();
  const tiltCache = new WeakMap<HTMLElement, TiltState>();
  const liftCache = new WeakMap<HTMLElement, Quick>();
  const glares = new Set<HTMLElement>();

  let activeMagnetic: HTMLElement | null = null;
  let activeTilt: HTMLElement | null = null;
  let activeLift: HTMLElement | null = null;

  const magneticState = (el: HTMLElement): MagneticState => {
    let state = magneticCache.get(el);
    if (!state) {
      state = {
        el,
        xTo: gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" }),
        yTo: gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" }),
      };
      magneticCache.set(el, state);
    }
    return state;
  };

  const tiltState = (el: HTMLElement): TiltState => {
    let state = tiltCache.get(el);
    if (!state) {
      gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });
      const glare = makeGlare(el);
      glares.add(glare);
      state = {
        el,
        xTo: gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" }),
        yTo: gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" }),
        glare,
      };
      tiltCache.set(el, state);
    }
    return state;
  };

  const liftState = (el: HTMLElement): Quick => {
    let quick = liftCache.get(el);
    if (!quick) {
      quick = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
      liftCache.set(el, quick);
    }
    return quick;
  };

  const resetMagnetic = (el: HTMLElement | null): void => {
    if (!el) return;
    const state = magneticState(el);
    state.xTo(0);
    state.yTo(0);
    el.style.removeProperty("will-change");
  };

  const resetTilt = (el: HTMLElement | null): void => {
    if (!el) return;
    const state = tiltState(el);
    state.xTo(0);
    state.yTo(0);
    state.glare.style.opacity = "0";
    el.style.removeProperty("will-change");
  };

  const resetLift = (el: HTMLElement | null): void => {
    if (!el) return;
    liftState(el)(0);
    el.style.removeProperty("will-change");
  };

  const onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse") return;
    const target = event.target instanceof Element ? event.target : null;

    const tiltEl = target?.closest<HTMLElement>("[data-tilt]") ?? null;
    if (tiltEl !== activeTilt) {
      resetTilt(activeTilt);
      activeTilt = tiltEl;
      if (activeTilt) activeTilt.style.willChange = "transform";
    }
    if (activeTilt) {
      const rect = activeTilt.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const state = tiltState(activeTilt);
        const strength = activeTilt.dataset.tilt === "panel" ? 6 : 10;
        state.yTo((px - 0.5) * strength * 2);
        state.xTo((0.5 - py) * strength * 2);
        state.glare.style.setProperty("--glare-x", `${px * 100}%`);
        state.glare.style.setProperty("--glare-y", `${py * 100}%`);
        state.glare.style.opacity = "0.55";
      }
    }

    const magneticEl = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
    if (magneticEl !== activeMagnetic) {
      resetMagnetic(activeMagnetic);
      activeMagnetic = magneticEl;
      if (activeMagnetic) activeMagnetic.style.willChange = "transform";
    }
    if (activeMagnetic) {
      const rect = activeMagnetic.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const strength = Number(activeMagnetic.dataset.magnetic || 0.25);
        const dx = (event.clientX - rect.left - rect.width / 2) * strength;
        const dy = (event.clientY - rect.top - rect.height / 2) * strength;
        const state = magneticState(activeMagnetic);
        state.xTo(gsap.utils.clamp(-14, 14, dx));
        state.yTo(gsap.utils.clamp(-10, 10, dy));
      }
    }
  };

  const onPointerOver = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse") return;
    const target = event.target instanceof Element ? event.target : null;
    const liftEl = target?.closest<HTMLElement>("[data-lift]") ?? null;
    if (!liftEl || liftEl.contains(event.relatedTarget as Node | null)) return;
    activeLift = liftEl;
    liftEl.style.willChange = "transform";
    liftState(liftEl)(-3);
  };

  const onPointerOut = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse") return;
    const target = event.target instanceof Element ? event.target : null;
    const liftEl = target?.closest<HTMLElement>("[data-lift]") ?? null;
    if (!liftEl || liftEl.contains(event.relatedTarget as Node | null)) return;
    resetLift(liftEl);
    if (activeLift === liftEl) activeLift = null;
  };

  const onLeave = (): void => {
    resetMagnetic(activeMagnetic);
    resetTilt(activeTilt);
    resetLift(activeLift);
    activeMagnetic = null;
    activeTilt = null;
    activeLift = null;
  };

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerover", onPointerOver, { passive: true });
  document.addEventListener("pointerout", onPointerOut, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave, { passive: true });

  return () => {
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerover", onPointerOver);
    document.removeEventListener("pointerout", onPointerOut);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    onLeave();
    for (const glare of glares) glare.remove();
  };
}
