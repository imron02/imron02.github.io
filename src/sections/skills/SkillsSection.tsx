import { lazy, Suspense } from "react";

const SkillsContent = lazy(() => import("./SkillsContent"));

export default function SkillsSection() {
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
        {"//"} 04 :: SKILLS
      </p>
      <h2
        id="skills-title"
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        Skills <span className="text-primary">&amp; tools</span>
      </h2>
      <Suspense>
        <SkillsContent />
      </Suspense>
    </section>
  );
}
