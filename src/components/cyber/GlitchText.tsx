import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type GlitchTag = "h1" | "h2" | "h3" | "p" | "span";

interface GlitchTextProps {
  text: string;
  as?: GlitchTag;
  /** Marks the real text node for the SplitText hook. */
  split?: boolean;
  className?: string;
  children?: never;
}

export default function GlitchText({
  text,
  as: Tag = "span",
  split = false,
  className,
}: GlitchTextProps) {
  const layers: ReactNode = (
    <>
      <span
        className="pointer-events-none absolute inset-0 select-none text-neon-secondary motion-safe:animate-glitch [animation-delay:-1.1s]"
        aria-hidden="true"
      >
        {text}
      </span>
      <span
        className="pointer-events-none absolute inset-0 select-none text-neon-primary motion-safe:animate-glitch [animation-delay:-2.2s]"
        aria-hidden="true"
      >
        {text}
      </span>
    </>
  );

  return (
    <Tag className={cn("relative inline-block", className)}>
      {layers}
      <span className="relative" data-split={split ? "true" : undefined}>
        {text}
      </span>
    </Tag>
  );
}
