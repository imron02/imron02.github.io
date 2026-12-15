import { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import { useLocale } from "../../lib/locale";
import { prefersReducedMotion } from "../../lib/reduceMotion";

const SESSION_KEY = "imron:boot";
const BOOT_DELAY = 600;
const FADE_DURATION = 200;
const DISMISS_EVENTS = ["keydown", "pointerdown", "wheel", "touchstart"] as const;

/**
 * One-shot boot overlay. Shows at most once per session and never under
 * `prefers-reduced-motion: reduce`. Every timer and listener is torn down with
 * the component, so a StrictMode remount cannot leave a stuck overlay.
 */
export default function BootOverlay() {
  const { messages } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage can be unavailable in private mode */
    }

    document.documentElement.setAttribute("data-boot", "run");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const started = performance.now();
    const tick = window.setInterval(() => {
      setProgress(Math.min(1, (performance.now() - started) / BOOT_DELAY));
    }, 60);

    let closed = false;
    let removal = 0;

    const close = (): void => {
      if (closed) return;
      closed = true;
      setClosing(true);
      window.clearInterval(tick);
      window.clearTimeout(timeout);
      for (const type of DISMISS_EVENTS) window.removeEventListener(type, close);
      removal = window.setTimeout(() => {
        document.documentElement.removeAttribute("data-boot");
        setMounted(false);
      }, FADE_DURATION);
    };

    const timeout = window.setTimeout(close, BOOT_DELAY);
    for (const type of DISMISS_EVENTS) window.addEventListener(type, close, { passive: true });

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timeout);
      window.clearTimeout(removal);
      for (const type of DISMISS_EVENTS) window.removeEventListener(type, close);
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    return () => document.documentElement.removeAttribute("data-boot");
  }, [mounted]);

  if (!mounted) return null;

  const percent = Math.round(progress * 100);
  const step =
    messages.shell.bootSteps[
      Math.min(
        messages.shell.bootSteps.length - 1,
        Math.floor(progress * messages.shell.bootSteps.length),
      )
    ];

  return (
    <div
      data-boot-overlay
      data-session-key={SESSION_KEY}
      className={`fixed inset-0 z-100 grid place-items-center bg-bg ${closing ? "opacity-0" : "opacity-100"} transition-opacity duration-200`}
    >
      <div className="absolute inset-0 cyber-grid" aria-hidden="true" />
      <div className="absolute inset-0 cyber-scanlines" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-neon-primary)_18%,transparent),transparent_62%)]"
        aria-hidden="true"
      />

      <div className="relative flex w-[min(88vw,520px)] flex-col gap-6">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] text-text-muted uppercase">
          <span>IMRON.OS v4.2.1</span>
          <span>00:00:0{Math.min(9, Math.floor(progress))}</span>
        </div>

        <p className="relative font-display text-[clamp(1.6rem,6vw,2.6rem)] font-black tracking-[0.08em] text-text-primary uppercase">
          <span
            className="pointer-events-none absolute inset-0 text-neon-primary motion-safe:animate-glitch [animation-delay:-1.4s]"
            aria-hidden="true"
          >
            {profile.name}
          </span>
          <span
            className="pointer-events-none absolute inset-0 text-neon-secondary motion-safe:animate-glitch [animation-delay:-2.1s]"
            aria-hidden="true"
          >
            {profile.name}
          </span>
          <span className="relative">{profile.name}</span>
        </p>

        <div className="h-1 overflow-hidden rounded-xs bg-surface-overlay">
          <span
            className="block h-full bg-[linear-gradient(90deg,var(--color-neon-primary),var(--color-neon-secondary))] shadow-[0_0_18px_var(--color-glow-neon-primary)]"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-text-secondary uppercase">
          <span>{step}</span>
          <span>{String(percent).padStart(3, "0")}%</span>
        </div>

        <p
          className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase"
          role="status"
          aria-live="polite"
        >
          <span>{progress < 1 ? messages.shell.bootStatus : messages.shell.bootReady}</span>
          <span aria-hidden="true" className="motion-safe:animate-caret-blink">
            _
          </span>
        </p>
      </div>
    </div>
  );
}
