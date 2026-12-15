import { Code2, Layers, Smartphone, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import { attributes, type AttributeIcon } from "../../data/attributes";
import { formatMessage, useLocale } from "../../lib/locale";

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
const ATTRIBUTE_NAMES_ID: Record<AttributeIcon, string> = {
  code: "Rekayasa Frontend",
  smartphone: "Pengembangan Seluler",
  layout: "Arsitektur UI",
  puzzle: "Pemecahan Masalah",
  layers: "Pengembangan Fullstack",
  sparkles: "Pengembangan Berbantuan AI",
};

/**
 * Toolkit grid from `attributes`. Levels render as 5-segment pips with the
 * final state in the DOM; counters animate via `data-counter` on view.
 */
export default function ToolkitGrid() {
  const { locale, messages } = useLocale();
  return (
    <div className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-body text-[11px] font-medium tracking-[0.08em] text-text-secondary">
          {messages.shell.toolkitHeading} ·{" "}
          {formatMessage(messages.shell.toolkitCount, { count: attributes.length })}
        </p>
        <a
          href="#skills"
          data-magnetic="0.16"
          className="font-body text-[11px] font-semibold tracking-[0.04em] text-primary hover:text-primary-hover"
        >
          {messages.shell.toolkitLink}
        </a>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {attributes.map((attribute) => {
          const Icon = ICONS[attribute.icon];
          const name = locale === "id" ? ATTRIBUTE_NAMES_ID[attribute.icon] : attribute.name;
          const tier =
            messages.shell.attributeTier[
              attribute.tier.toLowerCase() as keyof typeof messages.shell.attributeTier
            ];
          return (
            <li
              key={attribute.icon}
              data-reveal
              className="rounded-s border border-border-subtle bg-bg/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="flex min-w-0 items-center gap-2 font-body text-[12px] font-semibold text-text-primary">
                  <Icon className="size-3.5 shrink-0 text-neon-secondary" aria-hidden={true} />
                  <span className="truncate">{name}</span>
                </p>
                <span className="font-body text-[11px] font-semibold text-primary">
                  <span data-counter={String(attribute.level)}>{attribute.level}</span>
                  /5
                </span>
              </div>
              <div
                className="mt-2.5 flex gap-1.5"
                role="progressbar"
                aria-label={formatMessage(messages.shell.toolkitProgress, { name })}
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
              <p className="mt-2 font-body text-[11px] tracking-[0.04em] text-text-secondary uppercase">
                {locale === "id" ? tier : attribute.tier}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
