import { REVEAL_MOTION, currentBreakpoint, revealAmount } from "./config";
import { ScrollTrigger, gsap } from "./plugins";

/**
 * Reveal, mask-wipe, and terminal decode hooks. Every animation runs once on
 * first intersection; the CSS pre-state is only active while
 * `html[data-motion="js"]` exists, so reduced-motion and no-JS visitors always
 * see the final content.
 *
 * Calculate travel only when a batch enters view, using its current breakpoint.
 * Offscreen content waits in a CSS pre-state without per-node GSAP setup.
 */

/** Nodes that already finished their reveal, across breakpoint changes. */
const revealed = new WeakSet<HTMLElement>();

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-<>/\\";

function decode(text: string, progress: number): string {
  const reveal = Math.floor(text.length * progress);
  let out = "";
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === " " || index < reveal) {
      out += char;
    } else {
      out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
    }
  }
  return out;
}

export function initReveal(): () => void {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-mask]"),
  );
  if (nodes.length === 0) return () => {};

  const revealNodes = new Set(nodes.filter((node) => !node.hasAttribute("data-reveal-mask")));
  const maskNodes = nodes.filter((node) => node.hasAttribute("data-reveal-mask"));
  const tweens: gsap.core.Tween[] = [];

  const observer = new IntersectionObserver(
    (entries) => {
      const batch: HTMLElement[] = [];
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.target instanceof HTMLElement && !revealed.has(entry.target)) {
          batch.push(entry.target);
        }
      }
      if (batch.length === 0) return;

      const { duration, stagger } = REVEAL_MOTION[currentBreakpoint()];
      const starts = batch.map((node) => revealAmount(node.dataset.reveal ?? ""));
      for (const node of batch) {
        revealed.add(node);
        node.dataset.revealed = "true";
      }
      tweens.push(
        gsap.fromTo(
          batch,
          {
            opacity: 0,
            x: (index: number) => starts[index]!.x,
            y: (index: number) => starts[index]!.y,
            scale: (index: number) => starts[index]!.scale,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration,
            ease: "power3.out",
            stagger,
            overwrite: "auto",
            clearProps: "opacity,transform",
          },
        ),
      );
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
  );
  for (const node of revealNodes) observer.observe(node);

  // A Suspense boundary can mount more reveal targets after the engine starts.
  const mutations = new MutationObserver((records) => {
    for (const { addedNodes, removedNodes } of records) {
      for (const node of removedNodes) {
        if (!(node instanceof HTMLElement) || node.isConnected) continue;
        for (const target of revealNodes) {
          if (!node.contains(target)) continue;
          observer.unobserve(target);
          revealNodes.delete(target);
        }
      }
      for (const node of addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        const children = node.querySelectorAll<HTMLElement>("[data-reveal]");
        const targets = node.hasAttribute("data-reveal") ? [node, ...children] : children;
        for (const target of targets) {
          if (revealNodes.has(target)) continue;
          revealNodes.add(target);
          observer.observe(target);
        }
      }
    }
  });
  const main = document.querySelector("main");
  if (main) mutations.observe(main, { childList: true, subtree: true });

  // A `clip-path` pre-state makes the element look empty to IntersectionObserver,
  // so masks are measured by ScrollTrigger instead of observers.
  const maskTweens: gsap.core.Tween[] = [];
  const maskTriggers: ScrollTrigger[] = [];
  for (const node of maskNodes) {
    if (revealed.has(node)) {
      node.style.clipPath = "none";
      continue;
    }
    maskTriggers.push(
      ScrollTrigger.create({
        trigger: node,
        start: "top 92%",
        once: true,
        onEnter: () => {
          revealed.add(node);
          maskTweens.push(
            gsap.fromTo(
              node,
              { clipPath: "inset(0 100% 0 0)" },
              {
                clipPath: "inset(0 0% 0 0)",
                duration: 0.9,
                ease: "power4.inOut",
                overwrite: "auto",
              },
            ),
          );
        },
      }),
    );
  }

  return () => {
    observer.disconnect();
    mutations.disconnect();
    for (const trigger of maskTriggers) trigger.kill();
    for (const tween of tweens) tween.kill();
    for (const tween of maskTweens) tween.kill();
  };
}

export function initScramble(): () => void {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-scramble]"));
  if (nodes.length === 0) return () => {};

  const timers = new Map<HTMLElement, number>();
  const finalTexts = new Map<HTMLElement, string>();
  const observers: IntersectionObserver[] = [];

  for (const node of nodes) {
    const finalText = node.dataset.scramble ?? node.textContent ?? "";
    finalTexts.set(node, finalText);
    node.textContent = decode(finalText, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const started = performance.now();
          const duration = Math.min(900, 260 + finalText.length * 18);
          const timer = window.setInterval(() => {
            const progress = Math.min(1, (performance.now() - started) / duration);
            node.textContent = progress >= 1 ? finalText : decode(finalText, progress);
            if (progress >= 1) {
              window.clearInterval(timer);
              timers.delete(node);
            }
          }, 32);
          timers.set(node, timer);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    observers.push(observer);
  }

  return () => {
    for (const observer of observers) observer.disconnect();
    for (const timer of timers.values()) window.clearInterval(timer);
    for (const [node, text] of finalTexts) node.textContent = text;
  };
}
