import { useLocale } from "../../lib/locale";
import { experience } from "../../data/experience";
import CurrentDossier from "./CurrentDossier";
import RoleRow from "./RoleRow";
import TimelineRail from "./TimelineRail";

/**
 * Experience section: scroll-scrubbed DrawSVG spine, CSS 3D depth rail on
 * desktop, semantic role rows, current-role summary with counters.
 */
export default function ExperienceSection() {
  const { messages } = useLocale();
  const copy = messages.experience;
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative isolate scroll-mt-28 border-t border-border-subtle py-16 lg:py-24"
    >
      <p
        data-reveal="left"
        className="font-mono text-[11px] tracking-[0.18em] text-neon-secondary uppercase"
      >
        {"//"} 05 :: {copy.eyebrow}
      </p>
      <h2
        id="experience-title"
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        {copy.heading} <span className="text-primary">{copy.headingAccent}</span>
      </h2>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        {copy.intro}
      </p>

      <div className="mt-8 grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-2 gap-y-6 lg:grid-cols-[80px_minmax(0,1fr)_300px] lg:gap-6">
        <TimelineRail />
        <ol className="flex min-w-0 flex-col gap-3">
          {experience.map((item, index) => (
            <RoleRow key={`${item.company}-${item.start}`} item={item} index={index} />
          ))}
        </ol>
        <div data-reveal="right" className="col-span-2 lg:col-span-1">
          <CurrentDossier />
        </div>
      </div>
    </section>
  );
}
