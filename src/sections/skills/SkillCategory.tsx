import type { SkillCategory as Category } from "../../data/skills";
import ArtifactGrid from "./ArtifactGrid";
import SkillMeter from "./SkillMeter";

/**
 * One skill category: orbit-ring header, meter, artifact cards.
 * Rings are decorative CSS 3D, `aria-hidden`, no layout shift.
 */
export default function SkillCategory({ category }: { category: Category }) {
  return (
    <article
      data-reveal
      aria-labelledby={`skill-${category.id}`}
      className="relative overflow-hidden rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5"
    >
      <span
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full border border-neon-secondary/20 motion-safe:animate-neon-pulse"
        aria-hidden="true"
        data-depth="1"
      />
      <span
        className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full border border-neon-primary/25"
        aria-hidden="true"
        data-depth="2"
      />
      <div className="relative">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3
            id={`skill-${category.id}`}
            className="font-display text-[16px] font-bold tracking-[0.02em] text-text-primary uppercase"
          >
            <span className="mr-2 font-mono text-[11px] text-neon-secondary">{category.index}</span>
            {category.title}
          </h3>
        </div>
        <p className="mt-1.5 text-[12px] leading-relaxed text-text-secondary">
          {category.description}
        </p>
        <div className="mt-4">
          <SkillMeter category={category} />
        </div>
        <ArtifactGrid artifacts={category.artifacts} />
      </div>
    </article>
  );
}
