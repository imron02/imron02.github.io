import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

const panel = cva("relative overflow-hidden border", {
  variants: {
    variant: {
      plain: "border-border bg-surface/70",
      framed: "border-border bg-surface shadow-[0_24px_70px_var(--color-shadow-panel)]",
      holo: "border-[color-mix(in_srgb,var(--color-neon-secondary)_40%,transparent)] bg-[color-mix(in_srgb,var(--color-surface)_86%,transparent)] shadow-[0_0_44px_color-mix(in_srgb,var(--color-neon-secondary)_18%,transparent)] backdrop-blur-[6px]",
    },
  },
  defaultVariants: { variant: "framed" },
});

export type CyberPanelVariant = "plain" | "framed" | "holo";

export interface CyberPanelProps {
  variant?: CyberPanelVariant;
  title?: string;
  meta?: ReactNode;
  tilt?: "card" | "panel";
  as?: "section" | "aside" | "div" | "article";
  className?: string;
  bodyClassName?: string;
  id?: string;
  children?: ReactNode;
}

export default function CyberPanel({
  variant = "framed",
  title,
  meta,
  tilt,
  as: Tag = "div",
  className,
  bodyClassName,
  id,
  children,
}: CyberPanelProps) {
  return (
    <Tag className={cn(panel({ variant }), "rounded-m", className)} data-tilt={tilt} id={id}>
      <span
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-neon-primary)_8%,transparent),transparent_42%,color-mix(in_srgb,var(--color-neon-secondary)_8%,transparent))]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-4 bottom-4 left-0 w-px bg-[linear-gradient(180deg,transparent,var(--color-neon-primary),var(--color-neon-secondary),transparent)] opacity-80"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-0 left-0 size-3 border-t border-l border-neon-primary"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-0 right-0 size-3 border-t border-r border-neon-secondary"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-0 left-0 size-3 border-b border-l border-neon-secondary"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-0 bottom-0 size-3 border-r border-b border-neon-primary"
        aria-hidden="true"
      />

      {title ? (
        <header className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border-subtle px-4 py-3 sm:px-5">
          <p className="font-hud text-[9px] font-semibold tracking-[0.24em] text-neon-secondary uppercase">
            {title}
          </p>
          {meta ? (
            <p className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
              {meta}
            </p>
          ) : null}
        </header>
      ) : null}

      <div className={cn("relative", bodyClassName)}>{children}</div>
    </Tag>
  );
}
