import { useLayoutEffect, useRef } from "react";
import { useLocale, formatMessage } from "../../lib/locale";
import { getContactCopy } from "../../data/locales/contact";
import { profile } from "../../data/profile";
import { REDUCED_MOTION_QUERY } from "../../lib/reduceMotion";

/**
 * Typing terminal: prompt types once when in view, full text already in the
 * DOM for reduced motion and no-JS. Pointer moves never re-trigger it.
 */
export default function ContactTerminal() {
  const { locale, messages } = useLocale();
  const copy = getContactCopy(locale);
  const lineRef = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const prompt = formatMessage(messages.contact.terminal, { email: profile.email });

  useLayoutEffect(() => {
    const node = lineRef.current;
    if (!node) return;

    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (media.matches || played.current || !entries.some((entry) => entry.isIntersecting))
          return;
        played.current = true;
        observer.disconnect();
        let index = 0;
        timer = window.setInterval(() => {
          index += 1;
          node.textContent = prompt.slice(0, index);
          if (index >= prompt.length) window.clearInterval(timer);
        }, 34);
      },
      { threshold: 0.4 },
    );

    const sync = () => {
      if (!media.matches && !played.current) {
        observer.observe(node);
        return;
      }
      observer.disconnect();
      window.clearInterval(timer);
      node.textContent = prompt;
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      media.removeEventListener("change", sync);
    };
  }, [prompt]);

  return (
    <div
      data-reveal
      className="overflow-hidden rounded-m border border-border-subtle bg-surface/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border-subtle px-4 py-2.5">
        <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-text-secondary uppercase">
          <span
            className="size-1.5 rounded-full bg-success motion-safe:animate-glow-pulse"
            aria-hidden="true"
          />
          {copy.eyebrow} {copy.index}
        </span>
        <span className="font-mono text-[11px] tracking-widest text-neon-secondary uppercase">
          {copy.ticker}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <p className="font-mono text-[13px] leading-relaxed text-success sm:text-[14px]">
          <span ref={lineRef}>{prompt}</span>
          <span
            className="ml-1 inline-block h-3.75 w-2.25 translate-y-0.5 bg-success motion-safe:animate-caret-blink"
            aria-hidden="true"
          />
        </p>
        <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
          {copy.description}
        </p>
      </div>
    </div>
  );
}
