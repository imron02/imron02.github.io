import { Code2, Layers, Smartphone, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import { attributes, type AttributeIcon } from "../../data/attributes";

const ICONS: Record<
  AttributeIcon,
  ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>
> = {
  code: Code2,
  smartphone: Smartphone,
  layout: Layers,
  puzzle: Layers,
  layers: Layers,
  sparkles: Sparkles,
};

/**
 * Toolkit grid from `attributes`. Levels render as 5-segment pips with the
 * final state in the DOM; counters animate via `data-counter` on view.
 */
export default function ToolkitGrid() {
  return (
    <div className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-hud text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">
          Toolkit · {attributes.length} modules
        </p>
        <a
          href="#skills"
          data-magnetic="0.16"
          className="font-hud text-[10px] font-semibold tracking-[0.18em] text-primary uppercase hover:text-primary-hover"
        >
          Open arsenal →
        </a>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {attributes.map((attribute) => {
          const Icon = ICONS[attribute.icon];
          return (
            <li
              key={attribute.name}
              data-reveal
              className="rounded-s border border-border-subtle bg-bg/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="flex min-w-0 items-center gap-2 font-hud text-[10px] font-semibold tracking-[0.12em] text-text-primary uppercase">
                  <Icon className="size-3.5 shrink-0 text-neon-secondary" aria-hidden={true} />
                  <span className="truncate">{attribute.name}</span>
                </p>
                <span className="font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
                  <span data-counter={String(attribute.level)}>{attribute.level}</span>
                  /5
                </span>
              </div>
              <div
                className="mt-2.5 flex gap-1.5"
                role="progressbar"
                aria-label={`${attribute.name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={5}
                aria-valuenow={attribute.level}
              >
                {Array.from({ length: 5 }, (_, index) => {
                  const segment = index + 1;
                  return (
                    <span
                      key={segment}
                      aria-hidden="true"
                      className={
                        segment <= attribute.level
                          ? "h-1 flex-1 rounded-xs bg-primary shadow-[0_0_12px_var(--color-glow-primary)]"
                          : "h-1 flex-1 rounded-xs bg-border"
                      }
                    />
                  );
                })}
              </div>
              <p className="mt-2 font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase">
                {attribute.tier}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
