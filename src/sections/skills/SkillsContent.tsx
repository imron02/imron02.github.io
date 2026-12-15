import { useEffect } from "react";
import { skillArtifacts, skillCategories, skillProfile } from "../../data/skills";
import { artifactCopyId, categoryCopyId } from "../../data/locales/skills";
import { formatMessage, useLocale } from "../../lib/locale";
import { getLoadedMotion } from "../../lib/motion/loadMotion";
import ResearchLog from "./ResearchLog";
import SkillCategory from "./SkillCategory";

export default function SkillsContent() {
  const { locale, messages } = useLocale();
  useEffect(() => {
    getLoadedMotion()?.refreshMotion();
  }, []);
  const active = skillArtifacts.filter((artifact) => artifact.inActiveUse).length;
  const introTemplate = locale === "id" ? messages.skills.intro : skillProfile.intro;
  const intro = formatMessage(introTemplate, { tools: skillArtifacts.length, active });

  return (
    <>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        {intro}
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {skillCategories.map((category) => (
          <SkillCategory
            key={category.id}
            category={category}
            copy={locale === "id" ? categoryCopyId[category.id] : undefined}
            artifactCopy={locale === "id" ? artifactCopyId : undefined}
            messages={messages.skills}
          />
        ))}
      </div>
      <div className="mt-4">
        <ResearchLog locale={locale} messages={messages.skills} />
      </div>
    </>
  );
}
