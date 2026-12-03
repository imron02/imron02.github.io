import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

const sub = cva("font-hud text-[8px] leading-[1.2] tracking-[0.12em] uppercase", {
  variants: {
    subTone: {
      secondary: "text-secondary",
      gold: "text-accent-gold",
      success: "text-success",
      danger: "text-danger",
      muted: "text-text-muted",
    },
  },
  defaultVariants: { subTone: "secondary" },
});

export type StatTileTone = "secondary" | "gold" | "success" | "danger" | "muted";

export interface StatTileProps {
  label: string;
  value: ReactNode;
  sub?: string;
  subTone?: StatTileTone;
  className?: string;
}

export default function StatTile({
  label,
  value,
  sub: subText,
  subTone = "secondary",
  className,
}: StatTileProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 px-5.5 py-5 bg-surface border border-border rounded-m",
        className,
      )}
    >
      <span className="font-hud text-[8px] leading-[1.2] font-normal tracking-[0.18em] uppercase text-text-muted">
        {label}
      </span>
      <span className="font-display text-[28px] leading-none font-semibold text-text-primary">
        {value}
      </span>
      {subText ? <span className={sub({ subTone })}>{subText}</span> : null}
    </div>
  );
}
