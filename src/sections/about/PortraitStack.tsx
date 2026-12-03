import { asset } from "../../lib/asset";
import { profile, xpPercent } from "../../data/profile";

/**
 * CSS 3D portrait stack: layered depth rings + parallax art, tilt on fine
 * pointers only. No canvas — the page keeps its single WebGL context in hero.
 */
export default function PortraitStack() {
  return (
    <div data-tilt="panel" className="relative mx-auto w-full max-w-105">
      <div
        className="relative overflow-hidden rounded-l border border-border bg-surface shadow-[0_30px_90px_var(--color-shadow-panel)]"
        style={{ perspective: "1100px" }}
      >
        <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
            <span
              className="size-1.5 rounded-full bg-secondary motion-safe:animate-glow-pulse"
              aria-hidden="true"
            />
            Identity verified
          </span>
          <span className="rounded-xs border border-secondary/30 bg-tint-secondary px-2 py-0.5 font-hud text-[9px] font-bold tracking-[0.12em] text-secondary uppercase">
            {xpPercent}% sync
          </span>
        </div>
        <div className="relative aspect-4/5 overflow-hidden">
          <span
            className="pointer-events-none absolute inset-0 cyber-grid opacity-100"
            aria-hidden="true"
            data-depth="1"
          />
          <div data-parallax="0.06" className="absolute inset-0">
            <img
              src={asset("images/workspace-about.webp")}
              alt="Neon workspace portrait backdrop"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-70 filter-[saturate(0.8)_contrast(1.12)]"
            />
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-neon-primary)_34%,transparent),transparent_48%,color-mix(in_srgb,var(--color-neon-secondary)_30%,transparent))] mix-blend-color"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,var(--color-bg)_100%)] opacity-80"
              aria-hidden="true"
            />
          </div>
          <img
            src={asset(profile.avatar)}
            alt={`${profile.name}, ${profile.title}`}
            width={320}
            height={320}
            loading="lazy"
            decoding="async"
            data-depth="2"
            className="absolute bottom-6 left-1/2 size-44 -translate-x-1/2 rounded-full border-2 border-primary/70 object-cover shadow-[0_0_48px_var(--color-glow-primary)] sm:size-52"
          />
          <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xs border border-border bg-bg/80 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-neon-secondary uppercase backdrop-blur-sm">
            <span className="size-1 rounded-full bg-success" aria-hidden="true" />
            {profile.locationShort} · {profile.utcOffsetLabel}
          </div>
        </div>
      </div>
      <span
        className="pointer-events-none absolute -inset-px -z-10 rounded-l bg-[linear-gradient(135deg,var(--color-neon-primary),transparent_45%,var(--color-neon-secondary))] opacity-30 blur-md"
        aria-hidden="true"
      />
    </div>
  );
}
