import { cn } from "../../lib/cn";

interface ScrollProgressProps {
  className?: string;
}

/** Fixed reading-progress bar. The motion engine owns its `scaleX`. */
export default function ScrollProgress({ className }: ScrollProgressProps) {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-90 h-0.5 origin-left scale-x-0 bg-[linear-gradient(90deg,var(--color-neon-primary),var(--color-neon-secondary),var(--color-neon-violet))] shadow-[0_0_12px_var(--color-glow-neon-primary)]",
        className,
      )}
      data-progress
      aria-hidden="true"
    />
  );
}
