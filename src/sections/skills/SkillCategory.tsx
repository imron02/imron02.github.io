import type { SkillCategory as Category } from "../../data/skills";
import type { SkillCopy, ArtifactCopy } from "../../data/locales/skills";
import type { Messages } from "../../data/locales/messages";
import ArtifactGrid from "./ArtifactGrid";
import SkillMeter from "./SkillMeter";

type SkillMessages = Messages["skills"];

export default function SkillCategory({
  category,
  copy,
  artifactCopy,
  messages,
}: {
  category: Category;
  copy?: SkillCopy;
  artifactCopy?: Record<string, ArtifactCopy>;
  messages: SkillMessages;
}) {
  const title = copy?.title ?? category.title;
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
        <h3
          id={`skill-${category.id}`}
          className="font-display text-[16px] font-bold tracking-[0.02em] text-text-primary uppercase"
        >
          <span className="mr-2 font-mono text-[11px] text-neon-secondary">{category.index}</span>
          {title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">
          {copy?.description ?? category.description}
        </p>
        <div className="mt-4">
          <SkillMeter
            category={category}
            title={title}
            rank={copy?.rank ?? category.rank}
            messages={messages}
          />
        </div>
        <ArtifactGrid artifacts={category.artifacts} copy={artifactCopy} />
      </div>
    </article>
  );
}
