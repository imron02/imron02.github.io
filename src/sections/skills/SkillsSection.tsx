import { lazy, Suspense } from "react";
import { useLocale } from "../../lib/locale";

const SkillsContent = lazy(() => import("./SkillsContent"));

export default function SkillsSection() {
  const { messages } = useLocale();
  const copy = messages.skills;
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative isolate scroll-mt-28 border-t border-border-subtle py-16 lg:py-24"
    >
      <p
        data-reveal="left"
        className="font-mono text-[10px] tracking-[0.22em] text-neon-secondary uppercase"
      >
        {copy.eyebrow}
      </p>
      <h2
        id="skills-title"
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        {copy.heading} <span className="text-primary">{copy.headingAccent}</span>
      </h2>
      <Suspense>
        <SkillsContent />
      </Suspense>
    </section>
  );
}
