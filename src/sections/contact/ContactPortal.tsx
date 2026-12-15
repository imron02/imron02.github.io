import Button from "../../components/ui/Button";
import { useLocale } from "../../lib/locale";
import { getContactCopy } from "../../data/locales/contact";
import { profile } from "../../data/profile";

/**
 * Closing portal: CSS 3D ring stack (no canvas) + magnetic mailto CTA.
 * Rings decorative, `aria-hidden`; copy carries the meaning.
 */
export default function ContactPortal() {
  const { locale } = useLocale();
  const copy = getContactCopy(locale);
  return (
    <div
      data-reveal
      className="relative mt-10 overflow-hidden rounded-l border border-border-subtle bg-surface/70 px-4 py-10 text-center sm:px-6 sm:py-14"
    >
      <span
        className="pointer-events-none absolute inset-0 cyber-grid opacity-100"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon-primary/25 motion-safe:animate-neon-pulse sm:size-96"
        aria-hidden="true"
        data-depth="1"
      />
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 size-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon-secondary/30 sm:size-64"
        aria-hidden="true"
        data-depth="2"
      />
      <span
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-neon-primary)_14%,transparent),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative">
        <p className="font-mono text-[11px] tracking-[0.16em] text-neon-secondary uppercase">
          {copy.closing.kicker}
        </p>
        <p className="mx-auto mt-3 max-w-[30ch] font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-tight font-black tracking-tight text-text-primary uppercase">
          {copy.closing.title}
        </p>
        <p className="mx-auto mt-3 max-w-[46ch] font-body text-[13px] leading-relaxed text-text-secondary">
          “{copy.closing.quote}”
        </p>
        <div className="mt-6 flex justify-center">
          <Button href={`mailto:${profile.email}`} data-magnetic="0.25">
            <span aria-hidden="true">▷</span> {profile.email}
          </Button>
        </div>
      </div>
    </div>
  );
}
