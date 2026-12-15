import { projects } from "../../data/projects";
import { asset } from "../../lib/asset";
import { useLocale } from "../../lib/locale";
import { getProjectCopy, getFeaturedBlurb } from "../../data/locales/projects";

const RAIL_COUNT = 6;

/**
 * Featured project rail. Desktop pins the track via `data-pin-rail`; tablet
 * and mobile get a native snap rail with card reveals. Deep links use the
 * single-page `#project-<id>` anchors owned by the work section.
 */
export default function FeaturedRail() {
  const { locale, messages } = useLocale();
  const railProjects = projects.slice(0, RAIL_COUNT);

  return (
    <section className="group/rail mt-20 lg:mt-28" data-pin-rail aria-labelledby="featured-title">
      <div className="lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-neon-secondary uppercase">
              {"//"} {messages.shell.featuredRailLabel}
            </p>
            <h2
              id="featured-title"
              className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
            >
              {messages.home.featuredHeading}{" "}
              <span className="text-primary">{messages.home.featuredAccent}</span>
            </h2>
          </div>
          <a
            href="#work"
            data-magnetic="0.16"
            className="font-hud text-[10px] font-semibold tracking-[0.18em] text-primary uppercase hover:text-primary-hover"
          >
            {messages.home.featuredArchive}
          </a>
        </div>

        <ul
          data-pin-track
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 group-data-[pinned=true]/rail:w-max group-data-[pinned=true]/rail:snap-none group-data-[pinned=true]/rail:overflow-visible group-data-[pinned=true]/rail:pb-0"
        >
          {railProjects.map((project, index) => (
            <li
              data-reveal
              key={project.id}
              className="w-[78vw] shrink-0 snap-start sm:w-80 lg:w-[24rem]"
            >
              <a
                href={`#project-${project.id}`}
                data-tilt="card"
                className="group relative flex h-full flex-col overflow-hidden rounded-m border border-border-subtle bg-surface/80 transition-[border-color,box-shadow] duration-150 hover:border-primary/60 hover:shadow-[0_0_38px_var(--color-glow-primary)]"
              >
                <span className="relative block aspect-video overflow-hidden">
                  <img
                    src={asset(project.thumbnail)}
                    alt=""
                    width={640}
                    height={272}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,var(--color-surface)_100%)]"
                    aria-hidden="true"
                  />
                  <span className="absolute top-2 left-2 font-mono text-[10px] tracking-[0.18em] text-neon-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-2 p-4">
                  <span className="font-display text-[15px] font-bold tracking-[0.02em] text-text-primary uppercase">
                    {getProjectCopy(locale, project).title}
                  </span>
                  <span className="line-clamp-2 text-[12px] leading-relaxed text-text-secondary">
                    {getFeaturedBlurb(locale, project)}
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 pt-2 font-mono text-[10px] tracking-widest text-text-muted uppercase">
                    {project.technologies.slice(0, 2).join(" · ")}
                    <span className="text-primary" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
