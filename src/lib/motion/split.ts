import { MOTION_QUERIES, SPLIT_TYPE } from "./config";
import { gsap, SplitText } from "./plugins";

/**
 * Hero `SplitText` treatment with one rule per layout bucket: mobile keeps the
 * static lines, tablet splits lines, desktop splits lines + words. Each context
 * reverts its splits and tweens when the breakpoint changes so the accessible
 * text node is restored exactly once.
 */
export function initSplit(onBuilt: () => void): () => void {
  const mm = gsap.matchMedia();

  const run = (type: "lines" | "lines,words"): (() => void) => {
    const targets = gsap.utils.toArray<HTMLElement>("[data-split]");
    if (targets.length === 0) return () => {};

    let active = true;
    const splits: SplitText[] = [];
    const tweens: gsap.core.Tween[] = [];

    const build = (): void => {
      if (!active) return;
      for (const target of targets) {
        const split = new SplitText(target, { type, aria: "hidden" });
        splits.push(split);
        const units = type === "lines,words" ? split.words : split.lines;
        tweens.push(
          gsap.from(units, {
            yPercent: 115,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
            stagger: 0.04,
            delay: 0.1,
          }),
        );
      }
      onBuilt();
    };

    document.fonts.ready.then(build);

    return () => {
      active = false;
      for (const tween of tweens) tween.kill();
      for (const split of splits) split.revert();
    };
  };

  mm.add(MOTION_QUERIES.mobile, () => () => {});
  mm.add(MOTION_QUERIES.tablet, () =>
    run(SPLIT_TYPE.tablet === "none" ? "lines" : SPLIT_TYPE.tablet),
  );
  mm.add(MOTION_QUERIES.desktop, () =>
    run(SPLIT_TYPE.desktop === "none" ? "lines" : SPLIT_TYPE.desktop),
  );

  return () => mm.revert();
}
