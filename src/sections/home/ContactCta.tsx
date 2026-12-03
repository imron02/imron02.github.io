import CyberPanel from "../../components/cyber/CyberPanel";
import { profile } from "../../data/profile";

/**
 * Closing hero CTA. Magnetic pull on fine pointers; a plain static anchor
 * everywhere else. Copy derives from `profile.availability`.
 */
export default function ContactCta() {
  return (
    <section className="mt-20 lg:mt-24" aria-labelledby="cta-title">
      <CyberPanel
        variant="holo"
        tilt="panel"
        bodyClassName="p-6 sm:p-10"
        title="// OUTBOUND SIGNAL"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="cta-title"
              className="max-w-[18ch] font-display text-[clamp(1.8rem,4.6vw,3.2rem)] leading-none font-black tracking-tight text-text-primary uppercase"
            >
              Let&apos;s build the <span className="text-neon-secondary">next world</span>
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
              {profile.availability}. Remote-first, product-minded, and shipping interfaces that
              feel alive.
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            data-magnetic="0.22"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-s border border-neon-secondary/50 bg-tint-secondary px-5 py-3 font-hud text-[11px] font-bold tracking-[0.18em] text-neon-secondary uppercase shadow-[0_0_24px_var(--color-glow-neon-secondary)] transition-[box-shadow,translate] duration-150 hover:-translate-y-px hover:shadow-[0_0_40px_var(--color-glow-neon-secondary)] lg:self-auto"
          >
            Transmit message <span aria-hidden="true">↗</span>
          </a>
        </div>
      </CyberPanel>
    </section>
  );
}
