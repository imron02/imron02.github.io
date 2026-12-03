import { gsap } from "./plugins";

/**
 * Count-up hook: `data-counter="32"` (optional `data-prefix`, `data-suffix`,
 * `data-decimals`). The server-rendered value is already final, so reduced
 * motion and no-JS keep the correct number; this module only rewrites it when
 * motion is allowed.
 */
export function initCounters(): () => void {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-counter]"));
  if (nodes.length === 0) return () => {};

  const tweens: gsap.core.Tween[] = [];
  const observers: IntersectionObserver[] = [];

  const format = (node: HTMLElement, value: number): string => {
    const decimals = Number(node.dataset.decimals ?? 0);
    const prefix = node.dataset.prefix ?? "";
    const suffix = node.dataset.suffix ?? "";
    return `${prefix}${value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const node = entry.target as HTMLElement;
        const target = Number(node.dataset.counter ?? 0);
        if (!Number.isFinite(target)) continue;
        const proxy = { value: 0 };
        tweens.push(
          gsap.to(proxy, {
            value: target,
            duration: 1.7,
            ease: "power2.out",
            onStart: () => {
              node.textContent = format(node, 0);
            },
            onUpdate: () => {
              node.textContent = format(node, proxy.value);
            },
            onComplete: () => {
              node.textContent = format(node, target);
            },
          }),
        );
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.3 },
  );
  observers.push(observer);

  for (const node of nodes) {
    observer.observe(node);
  }

  return () => {
    for (const item of observers) item.disconnect();
    for (const tween of tweens) tween.kill();
  };
}
