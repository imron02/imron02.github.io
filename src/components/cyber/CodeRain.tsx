import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { REDUCED_MOTION_QUERY } from "../../lib/reduceMotion";

interface CodeRainProps {
  className?: string;
}

const MAX_DPR = 1.5;
const MAX_COLUMNS = 90;
const FRAME_INTERVAL = 48;

function parseRgb(value: string): [number, number, number] {
  const hex = value.trim().replace("#", "");
  if (hex.length === 3) {
    return [
      Number.parseInt(hex.charAt(0) + hex.charAt(0), 16),
      Number.parseInt(hex.charAt(1) + hex.charAt(1), 16),
      Number.parseInt(hex.charAt(2) + hex.charAt(2), 16),
    ];
  }
  return [
    Number.parseInt(hex.slice(0, 2), 16),
    Number.parseInt(hex.slice(2, 4), 16),
    Number.parseInt(hex.slice(4, 6), 16),
  ];
}

/**
 * Decorative canvas rain. Caps DPR at 1.5, pauses offscreen and on hidden tabs,
 * renders nothing under reduced motion, and removes every listener on unmount.
 */
export default function CodeRain({ className }: CodeRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => setEnabled(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const styles = getComputedStyle(document.documentElement);
    const bg = parseRgb(styles.getPropertyValue("--color-bg") || "#05060b");
    const primary = parseRgb(styles.getPropertyValue("--color-neon-primary") || "#ff2e93");
    const secondary = parseRgb(styles.getPropertyValue("--color-neon-secondary") || "#22d3ee");
    const glyphs = "01ABCDEF<>{}[]/\\#$%&*+=".split("");

    let width = 0;
    let height = 0;
    let pixelRatio = 0;
    let columns = 0;
    let fontSize = 14;
    let drops: number[] = [];
    let inView = true;
    let pageVisible = !document.hidden;
    let lastFrame = 0;
    let frame = 0;
    let running = false;

    const resize = (): void => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      if (rect.width === width && rect.height === height && dpr === pixelRatio) return;
      width = rect.width;
      height = rect.height;
      pixelRatio = dpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontSize = width < 640 ? 11 : 14;
      columns = Math.min(MAX_COLUMNS, Math.max(12, Math.floor(width / (fontSize + 4))));
      drops = Array.from({ length: columns }, () => Math.random() * -height);
      context.font = `${fontSize}px ui-monospace, monospace`;
    };

    const stop = (): void => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const start = (): void => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(draw);
    };

    const draw = (time: number): void => {
      if (!inView || !pageVisible) {
        stop();
        return;
      }
      frame = requestAnimationFrame(draw);
      if (time - lastFrame < FRAME_INTERVAL) return;
      lastFrame = time;

      context.fillStyle = `rgba(${bg[0]}, ${bg[1]}, ${bg[2]}, 0.16)`;
      context.fillRect(0, 0, width, height);
      context.font = `${fontSize}px ui-monospace, monospace`;

      for (let index = 0; index < columns; index += 1) {
        const x = index * (width / columns);
        const y = drops[index] ?? 0;
        if (y > 0 && y < height + fontSize) {
          const glyph = glyphs[Math.floor(Math.random() * glyphs.length)] ?? "0";
          const neon = index % 3 === 0 ? secondary : primary;
          context.fillStyle = `rgba(${neon[0]}, ${neon[1]}, ${neon[2]}, ${Math.random() * 0.35 + 0.25})`;
          context.fillText(glyph, x, y);
          context.fillStyle = `rgba(${neon[0]}, ${neon[1]}, ${neon[2]}, 0.9)`;
          context.fillText(glyph, x, y);
        }
        drops[index] = y + fontSize + 3 + Math.random() * 4;
        if ((drops[index] ?? 0) > height + Math.random() * 240) {
          drops[index] = Math.random() * -height * 0.4;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView && pageVisible) start();
        else stop();
      },
      { threshold: 0 },
    );
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const onVisibility = (): void => {
      pageVisible = !document.hidden;
      if (pageVisible && inView) start();
      else stop();
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full opacity-60" />
    </div>
  );
}
