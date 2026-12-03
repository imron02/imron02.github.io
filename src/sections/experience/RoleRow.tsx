import type { ExperienceItem } from "../../data/experience";

/**
 * One career row: semantic list item, dates readable without motion.
 * Active role gets the highlighted node; parallel contracts marked.
 */
export default function RoleRow({ item, index }: { item: ExperienceItem; index: number }) {
  return (
    <li
      data-reveal
      className="relative grid gap-1 rounded-s border border-border-subtle bg-bg/60 p-3 pl-5 sm:p-4 sm:pl-6"
    >
      <span
        className={
          item.active
            ? "absolute top-4 left-2 size-2 rounded-full bg-primary shadow-[0_0_14px_var(--color-glow-primary)] motion-safe:animate-status-ping"
            : "absolute top-4 left-2 size-2 rounded-full border border-neon-secondary/60 bg-surface"
        }
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-display text-[14px] font-bold tracking-[0.02em] text-text-primary uppercase">
          {item.role}
          {item.active && <span className="ml-2 text-[10px] text-primary">● ACTIVE QUEST</span>}
        </p>
        <p className="font-mono text-[10px] tracking-[0.16em] text-neon-secondary uppercase">
          {item.start} → {item.end}
        </p>
      </div>
      <p className="font-hud text-[11px] font-semibold tracking-widest text-text-secondary uppercase">
        {String(index + 1).padStart(2, "0")} :: {item.company}
        {item.parallel ? " · PARALLEL CONTRACT" : ""}
      </p>
      {item.summary && (
        <p className="text-[12px] leading-relaxed text-text-muted">{item.summary}</p>
      )}
      <p className="font-mono text-[10px] tracking-[0.12em] text-text-muted uppercase">
        {item.technologies.join(" · ")}
      </p>
    </li>
  );
}
