import type { SkillCategory } from "../../data/skills";

/**
 * Category meter: equipped-artifact ratio. Value derives from data; the
 * number is already in the DOM, `data-counter` animates it on view.
 */
export default function SkillMeter({ category }: { category: SkillCategory }) {
  const equipped = category.artifacts.filter((a) => a.equippedByDefault).length;
  const total = category.artifacts.length;
  const percent = total === 0 ? 0 : Math.round((equipped / total) * 100);

  return (
    <div
      role="progressbar"
      aria-label={`${category.title} equipped ratio`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase">
          Equipped
        </span>
        <span className="font-display text-[20px] leading-none font-black text-text-primary">
          <span data-counter={String(percent)} data-suffix="%">
            {percent}%
          </span>
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-xs bg-[color-mix(in_srgb,var(--color-text-primary)_7%,transparent)]">
        <span
          data-reveal-mask
          className="block h-full rounded-[inherit] bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1.5 font-mono text-[9px] tracking-[0.14em] text-text-muted uppercase">
        {equipped}/{total} artifacts · {category.rank}
      </p>
    </div>
  );
}
