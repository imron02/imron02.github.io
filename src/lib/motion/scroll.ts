import { MOTION_QUERIES, PARALLAX_MOTION, type Breakpoint } from "./config";
import { gsap, ScrollTrigger } from "./plugins";

/**
 * Scroll-owned hooks: parallax, the pinned horizontal rail, and the fixed
 * progress bar. Parallax runs on every breakpoint with breakpoint-scaled travel;
 * the pin exists only above 1024px with at least 640px of height.
 */
export function initScroll(): () => void {
  const mm = gsap.matchMedia();
  const triggers: ScrollTrigger[] = [];
  let refreshTimer = 0;

  const parallaxNodes = gsap.utils.toArray<HTMLElement>("[data-parallax]");

  const runParallax = (breakpoint: Breakpoint): (() => void) => {
    const { factor, maxPercent } = PARALLAX_MOTION[breakpoint];
    const tweens: gsap.core.Tween[] = [];

    for (const node of parallaxNodes) {
      if (node.closest("[data-pin-rail]")) continue;
      const amount = Number(node.dataset.parallax ?? 0.15);
      if (!Number.isFinite(amount) || amount === 0) continue;
      const travel = Math.min(amount * 100 * factor, maxPercent);
      tweens.push(
        gsap.fromTo(
          node,
          { yPercent: travel / 2 },
          {
            yPercent: -travel / 2,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        ),
      );
    }

    return () => {
      for (const tween of tweens) tween.kill();
    };
  };

  mm.add(MOTION_QUERIES.mobile, () => runParallax("mobile"));
  mm.add(MOTION_QUERIES.tablet, () => runParallax("tablet"));
  mm.add(MOTION_QUERIES.desktop, () => runParallax("desktop"));

  mm.add(MOTION_QUERIES.pin, () => {
    const rails = gsap.utils.toArray<HTMLElement>("[data-pin-rail]");
    const cleanups: Array<() => void> = [];

    for (const rail of rails) {
      const track = rail.querySelector<HTMLElement>("[data-pin-track]");
      if (!track) continue;
      const distance = track.scrollWidth - rail.clientWidth;
      if (distance <= 0) continue;
      rail.dataset.pinned = "true";
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - rail.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: rail,
          start: "top top",
          end: () => `+=${Math.max(1, track.scrollWidth - rail.clientWidth)}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      const revealFocusedCard = (event: FocusEvent) => {
        const card = event.target instanceof HTMLElement ? event.target.closest("li") : null;
        const trigger = tween.scrollTrigger;
        if (!card || !trigger || !card.querySelector(":focus-visible")) return;
        const { left, right } = card.getBoundingClientRect();
        const railBox = rail.getBoundingClientRect();
        if (left >= railBox.left && right <= railBox.right) return;
        const travel = track.scrollWidth - rail.clientWidth;
        const x = Number(gsap.getProperty(track, "x"));
        const offset = Math.max(0, left - railBox.left - x);
        const progress = Math.min(1, offset / Math.max(1, travel));
        trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
        trigger.update();
        trigger.getTween()?.progress(1);
      };
      track.addEventListener("focusin", revealFocusedCard);
      cleanups.push(() => {
        track.removeEventListener("focusin", revealFocusedCard);
        rail.removeAttribute("data-pinned");
      });
    }

    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  });

  const timeline = gsap.context(() => {
    for (const path of gsap.utils.toArray<SVGPathElement>("[data-timeline-path]")) {
      gsap.fromTo(
        path,
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: path.ownerSVGElement,
            start: "top 85%",
            end: "bottom 45%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    }
  });

  const progressBars = gsap.utils.toArray<HTMLElement>("[data-progress]");
  for (const bar of progressBars) {
    gsap.set(bar, { transformOrigin: "left center", scaleX: 0 });
    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: "max",
        scrub: true,
        onUpdate: (self) => {
          gsap.set(bar, { scaleX: self.progress });
        },
      }),
    );
  }

  const refresh = (): void => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
  };
  window.addEventListener("resize", refresh, { passive: true });
  window.addEventListener("orientationchange", refresh, { passive: true });

  return () => {
    window.clearTimeout(refreshTimer);
    window.removeEventListener("resize", refresh);
    window.removeEventListener("orientationchange", refresh);
    for (const trigger of triggers) trigger.kill();
    timeline.revert();
    mm.revert();
  };
}
