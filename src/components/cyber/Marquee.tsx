import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface MarqueeProps {
  className?: string;
  label?: string;
  children: ReactNode;
}

export default function Marquee({ className, label, children }: MarqueeProps) {
  return (
    <div className={cn("group relative flex overflow-hidden", className)} data-marquee>
      {label ? <p className="sr-only">{label}</p> : null}
      <div className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center gap-8 pr-8">{children}</div>
        <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
