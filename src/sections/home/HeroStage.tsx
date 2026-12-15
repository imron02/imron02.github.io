import { asset } from "../../lib/asset";
import { useLocale } from "../../lib/locale";

/**
 * Right hero column: the neon workspace frame with tilt + parallax. The 3D
 * HoloCore band lives below the grid; this frame is CSS 3D only, no canvas.
 */
export default function HeroStage() {
  const { messages } = useLocale();
  return (
    <div data-tilt="panel" className="relative rounded-l">
      <div className="relative overflow-hidden rounded-l border border-border bg-surface shadow-[0_30px_90px_var(--color-shadow-panel)]">
        <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
            <span
              className="size-1.5 rounded-full bg-primary motion-safe:animate-glow-pulse"
              aria-hidden="true"
            />
            {messages.shell.workspaceLabel}
          </span>
        </div>
        <div className="relative overflow-hidden">
          <div data-parallax="0.05" className="relative">
            <img
              src={asset("images/workspace.webp")}
              srcSet={`${asset("images/workspace-640.webp")} 640w, ${asset("images/workspace.webp")} 1200w`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={messages.shell.workspaceAlt}
              width={1200}
              height={805}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full object-cover filter-[saturate(0.75)_contrast(1.15)] max-sm:h-16"
            />
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-neon-primary)_38%,transparent),transparent_45%,color-mix(in_srgb,var(--color-neon-secondary)_32%,transparent))] mix-blend-color"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,var(--color-bg)_100%)] opacity-70"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 cyber-scanlines opacity-100"
              aria-hidden="true"
            />
          </div>
          <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xs border border-border bg-bg/80 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-neon-secondary uppercase backdrop-blur-sm">
            <span className="size-1 rounded-full bg-success" aria-hidden="true" />
            {messages.shell.signalLocked}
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
