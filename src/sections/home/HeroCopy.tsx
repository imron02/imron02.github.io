import Button from "../../components/ui/Button";
import GlitchText from "../../components/cyber/GlitchText";
import { getProfileCopy } from "../../data/locales/profile";
import { formatMessage, useLocale } from "../../lib/locale";
import { techInventory } from "../../data/tech";

const VISIBLE_MODULES = 5;

/**
 * Hero copy column: scramble eyebrow, glitch H1, tagline, anchor CTAs, and the
 * tech module chips. All copy derives from `profile` and `techInventory`.
 */
export default function HeroCopy() {
  const { locale, messages } = useLocale();
  const copy = getProfileCopy(locale);
  const title = messages.shell.h1;
  const eyebrow = formatMessage(messages.shell.heroEyebrow, {
    specialization: copy.specializationLabel.toUpperCase(),
  });

  return (
    <div>
      <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-neon-secondary uppercase">
        <span className="sr-only">{eyebrow}</span>
        <span aria-hidden="true" data-scramble={eyebrow}>
          {eyebrow}
        </span>
      </p>

      <h1
        id="page-title"
        aria-label={title.replaceAll("\n", " ")}
        className="mt-4 font-display text-[clamp(2.4rem,7.4vw,5.6rem)] leading-[0.96] font-black tracking-[0.01em] uppercase xs:text-[2rem]"
      >
        <GlitchText text={title} as="span" split className="whitespace-pre-line" />
      </h1>

      <p className="mt-5 max-w-[42ch] font-mono text-[13px] leading-relaxed text-text-secondary sm:text-[14px]">
        {copy.tagline} <span className="text-primary">&gt;_</span>
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button href="#work" data-magnetic="0.2">
          <span aria-hidden="true">▷</span> {messages.shell.heroExplore}
        </Button>
        <Button href="#contact" variant="ghost" data-magnetic="0.18">
          <span aria-hidden="true">◉</span> {messages.shell.heroContact}
        </Button>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {techInventory.slice(0, VISIBLE_MODULES).map((item) => (
          <span
            key={item.label}
            className="rounded-xs border border-border-subtle bg-surface/60 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-text-muted uppercase"
          >
            {item.label}
          </span>
        ))}
        <span className="font-mono text-[10px] tracking-[0.12em] text-primary uppercase">
          {formatMessage(messages.shell.modules, { count: techInventory.length - VISIBLE_MODULES })}
        </span>
      </div>
    </div>
  );
}
