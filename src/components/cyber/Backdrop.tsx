import { cn } from "../../lib/cn";

interface BackdropProps {
  className?: string;
}

/** Fixed ambient layer. Decorative only: static gradients, no images. */
export default function Backdrop({ className }: BackdropProps) {
  return (
    <div
      className={cn("pointer-events-none fixed inset-0 z-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-bg" />
      <div className="absolute top-[-18%] left-[-12%] h-[62vh] w-[62vw] bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-neon-primary)_22%,transparent),transparent_66%)] blur-3xl" />
      <div className="absolute right-[-16%] bottom-[-22%] h-[70vh] w-[70vw] bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-neon-secondary)_16%,transparent),transparent_68%)] blur-3xl" />
      <div className="absolute top-[38%] left-1/2 h-[38vh] w-[86vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-neon-violet)_12%,transparent),transparent_72%)] blur-3xl" />
      <div className="absolute inset-0 cyber-grid" />
      <div className="absolute inset-0 cyber-scanlines" />
      <div className="absolute inset-0 cyber-noise" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-bg)_100%)] opacity-90" />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--color-neon-primary)_70%,transparent),transparent)] motion-safe:animate-scan-sweep" />
    </div>
  );
}
