import GlitchText from "../../components/cyber/GlitchText";
import Badge from "../../components/ui/Badge";
import { profile } from "../../data/profile";

/**
 * Identity block: glitch name, terminal-style bio, work-mode chips.
 * All copy derives from `profile`; no hardcoded identity strings.
 */
export default function IdentityBlock() {
  return (
    <div>
      <p
        data-scramble={`// PROFILE :: ${profile.name.toUpperCase()}`}
        className="font-mono text-[11px] font-semibold tracking-[0.2em] text-neon-secondary uppercase"
      >
        {`// PROFILE :: ${profile.name.toUpperCase()}`}
      </p>
      <h3 className="mt-4 font-display text-[clamp(1.6rem,3.6vw,2.4rem)] leading-tight font-black tracking-tight text-text-primary uppercase">
        <GlitchText text={profile.name} as="span" />
      </h3>
      <p className="mt-2 font-hud text-[11px] tracking-[0.22em] text-primary uppercase">
        {profile.title} · LV.{profile.level} · {profile.rank}-RANK
      </p>
      <div className="relative mt-5 border-l-2 border-primary/60 bg-surface/60">
        <p
          data-typewriter-source
          className="px-4 py-3 font-mono text-[13px] leading-relaxed text-text-secondary"
        >
          <span className="text-success" aria-hidden="true">
            {"> "}
          </span>
          {profile.bio}
        </p>
        <p
          aria-hidden="true"
          data-typewriter-layer
          className="absolute inset-0 px-4 py-3 font-mono text-[13px] leading-relaxed text-text-secondary"
        >
          <span className="text-success">{"> "}</span>
          <span data-typewriter={profile.bio} />
          <span
            className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-primary motion-safe:animate-caret-blink"
            aria-hidden="true"
          />
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge tone="secondary">{profile.workMode}</Badge>
        <Badge tone="gold">{profile.availability}</Badge>
        <Badge tone="primary">{profile.currentFocus}</Badge>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Location", value: profile.locationShort },
          { label: "Timezone", value: profile.utcOffsetLabel },
          { label: "Stack", value: profile.preferredStack },
          { label: "Alignment", value: profile.alignment },
        ].map((fact) => (
          <div
            key={fact.label}
            data-reveal
            className="rounded-s border border-border-subtle bg-surface/70 px-3 py-2.5"
          >
            <dt className="font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase">
              {fact.label}
            </dt>
            <dd className="mt-1 truncate font-hud text-[11px] font-semibold tracking-[0.08em] text-text-primary uppercase">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
