import { useLocale } from "../../lib/locale";
import { getExperienceCopy } from "../../data/locales/experience";
import type { ExperienceItem } from "../../data/experience";

/**
 * One career row: semantic list item, dates readable without motion.
 * Active role gets the highlighted node; parallel contracts marked.
 */
export default function RoleRow({ item, index }: { item: ExperienceItem; index: number }) {
  const { locale, messages } = useLocale();
  const copy = getExperienceCopy(locale, item);
  const labels = messages.experience;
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
        <p className="font-body text-[15px] font-semibold text-text-primary">
          {copy.role}
          {item.active && (
            <span className="ml-2 text-[11px] font-medium text-primary">● {labels.active}</span>
          )}
        </p>
        <p className="font-mono text-[11px] tracking-[0.08em] text-neon-secondary uppercase">
          {copy.start} → {copy.end}
        </p>
      </div>
      <p className="font-body text-[12px] font-medium text-text-secondary">
        {String(index + 1).padStart(2, "0")} · {copy.company}
        {item.parallel ? ` · ${labels.parallel}` : ""}
      </p>
      {copy.summary && (
        <p className="text-[13px] leading-relaxed text-text-secondary">{copy.summary}</p>
      )}
      <p className="font-mono text-[11px] tracking-[0.04em] text-text-secondary">
        {item.technologies.join(" · ")}
      </p>
    </li>
  );
}
