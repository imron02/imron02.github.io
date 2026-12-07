import { skillArtifacts, skillCategories, skillProfile } from "../../data/skills";
import ResearchLog from "./ResearchLog";
import SkillCategory from "./SkillCategory";

export default function SkillsContent() {
  const active = skillArtifacts.filter((artifact) => artifact.inActiveUse).length;
  const intro = skillProfile.intro
    .replace("{tools}", String(skillArtifacts.length))
    .replace("{active}", String(active));

  return (
    <>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        {intro}
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {skillCategories.map((category) => (
          <SkillCategory key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-4">
        <ResearchLog />
      </div>
    </>
  );
}
