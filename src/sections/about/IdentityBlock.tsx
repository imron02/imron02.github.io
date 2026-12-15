import GlitchText from "../../components/cyber/GlitchText";
import Badge from "../../components/ui/Badge";
import { profile } from "../../data/profile";
import { getProfileCopy } from "../../data/locales/profile";
import { formatMessage, useLocale } from "../../lib/locale";

/**
 * Identity block: glitch name, terminal-style bio, work-mode chips.
 * All copy derives from `profile`; no hardcoded identity strings.
 */
export default function IdentityBlock() {
  const { locale, messages } = useLocale();
  const copy = getProfileCopy(locale);
  const eyebrow = formatMessage(messages.shell.profile, { name: profile.name.toUpperCase() });
  const rank = formatMessage(messages.shell.identityRank, {
    level: profile.level,
    rank: profile.rank,
  });
  const facts: Array<{ id: keyof typeof messages.shell.identityFacts; value: string }> = [
    { id: "location", value: profile.locationShort },
    { id: "timezone", value: profile.utcOffsetLabel },
    { id: "stack", value: profile.preferredStack },
    { id: "alignment", value: copy.alignment },
  ];
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-neon-secondary uppercase">
        <span className="sr-only">{eyebrow}</span>
        <span aria-hidden="true" data-scramble={eyebrow}>
          {eyebrow}
        </span>
      </p>
      <h3 className="mt-4 font-display text-[clamp(1.6rem,3.6vw,2.4rem)] leading-tight font-black tracking-tight text-text-primary uppercase">
        <GlitchText text={profile.name} as="span" />
      </h3>
      <p className="mt-2 wrap-break-word font-hud text-[11px] tracking-[0.22em] text-primary uppercase">
        {copy.title} · {rank}
      </p>
      <div className="relative mt-5 border-l-2 border-primary/60 bg-surface/60">
        <p
          data-typewriter-source
          className="px-4 py-3 font-mono text-[13px] leading-relaxed text-text-secondary"
        >
          <span className="text-success" aria-hidden="true">
            {"> "}
          </span>
          {copy.bio}
        </p>
        <p
          aria-hidden="true"
          data-typewriter-layer
          className="absolute inset-0 px-4 py-3 font-mono text-[13px] leading-relaxed text-text-secondary"
        >
          <span className="text-success">{"> "}</span>
          <span data-typewriter={copy.bio} />
          <span
            className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-primary motion-safe:animate-caret-blink"
            aria-hidden="true"
          />
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge tone="secondary">{copy.workMode}</Badge>
        <Badge tone="gold">{copy.availability}</Badge>
        <Badge tone="primary">{copy.currentFocus}</Badge>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map((fact) => (
          <div
            key={fact.id}
            data-reveal
            className="rounded-s border border-border-subtle bg-surface/70 px-3 py-2.5"
          >
            <dt className="font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase">
              {messages.shell.identityFacts[fact.id]}
            </dt>
            <dd className="mt-1 wrap-break-word font-hud text-[11px] font-semibold tracking-[0.08em] text-text-primary uppercase">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
