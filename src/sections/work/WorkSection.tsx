import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getLoadedMotion } from "../../lib/motion/loadMotion";
import { prefersReducedMotion } from "../../lib/reduceMotion";
import { projects, type ProjectFilter as Filter } from "../../data/projects";
import { useLocale, formatMessage } from "../../lib/locale";
import ProjectDossier from "./ProjectDossier";
import ProjectFilter from "./ProjectFilter";
import ProjectRow from "./ProjectRow";

type ActiveFilter = Filter | "all";

/**
 * Work section: 19 projects, working filter with GSAP Flip reflow, sticky
 * dossier on desktop. The list stays visible when filters remount rows.
 */
export default function WorkSection() {
  const { messages } = useLocale();
  const [active, setActive] = useState<ActiveFilter>("all");
  const listRef = useRef<HTMLUListElement>(null);
  const layout = useRef<Flip.FlipState | undefined>(undefined);

  useEffect(() => {
    const reset = () => {
      if (location.hash.startsWith("#project-")) setActive("all");
    };
    window.addEventListener("hashchange", reset);
    return () => window.removeEventListener("hashchange", reset);
  }, []);
  const visible = active === "all" ? projects : projects.filter((p) => p.filters.includes(active));

  const changeFilter = (next: ActiveFilter) => {
    if (next === active) return;
    const motion = getLoadedMotion();
    const list = listRef.current;
    layout.current =
      motion && list && !prefersReducedMotion() ? motion.Flip.getState(list.children) : undefined;
    setActive(next);
  };

  useLayoutEffect(() => {
    const state = layout.current;
    layout.current = undefined;
    if (state) getLoadedMotion()?.Flip.from(state, { duration: 0.55, ease: "power3.inOut" });
  }, [active]);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative isolate scroll-mt-28 border-t border-border-subtle py-16 lg:py-24"
    >
      <p
        data-reveal="left"
        className="font-mono text-[10px] tracking-[0.22em] text-neon-secondary uppercase"
      >
        {"//"} 03 :: {messages.work.eyebrow}
      </p>
      <h2
        id="work-title"
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        {messages.work.heading} <span className="text-primary">{messages.work.headingAccent}</span>
      </h2>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        {messages.work.intro}
      </p>

      <div data-reveal className="mt-6">
        <ProjectFilter active={active} onChange={changeFilter} />
        <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
          {formatMessage(messages.work.showing, {
            visible: visible.length,
            total: projects.length,
          })}
          {active !== "all" && ` · ${messages.work.filters[active]}`}
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <ul ref={listRef} data-flip className="flex min-w-0 flex-col gap-4" aria-live="polite">
          {visible.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </ul>
        <div data-reveal="right">
          <ProjectDossier />
        </div>
      </div>
    </section>
  );
}
