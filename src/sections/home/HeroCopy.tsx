import Button from "../../components/ui/Button";
import GlitchText from "../../components/cyber/GlitchText";
import { profile } from "../../data/profile";
import { techInventory } from "../../data/tech";

const VISIBLE_MODULES = 5;
const TITLE = "SENIOR\nFRONTEND\nENGINEER";

/**
 * Hero copy column: scramble eyebrow, glitch H1, tagline, anchor CTAs, and the
 * tech module chips. All copy derives from `profile` and `techInventory`.
 */
export default function HeroCopy() {
  const eyebrow = `// SESSION 01 :: ${profile.specializationLabel.toUpperCase()}`;

  return (
    <div>
      <p
        data-scramble={eyebrow}
        className="font-mono text-[11px] font-semibold tracking-[0.2em] text-neon-secondary uppercase"
      >
        {eyebrow}
      </p>

      <h1
        id="page-title"
        aria-label={TITLE.replaceAll("\n", " ")}
        className="mt-4 font-display text-[clamp(2.4rem,7.4vw,5.6rem)] leading-[0.96] font-black tracking-[0.01em] uppercase"
      >
        <GlitchText text={TITLE} as="span" split className="whitespace-pre-line" />
      </h1>

      <p className="mt-5 max-w-[42ch] font-mono text-[13px] leading-relaxed text-text-secondary sm:text-[14px]">
        {profile.tagline} <span className="text-primary">&gt;_</span>
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button href="#work" data-magnetic="0.2">
          <span aria-hidden="true">▷</span> Explore my work
        </Button>
        <Button href="#contact" variant="ghost" data-magnetic="0.18">
          <span aria-hidden="true">◉</span> Get in touch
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
          +{techInventory.length - VISIBLE_MODULES} MODULES
        </span>
      </div>
    </div>
  );
}
