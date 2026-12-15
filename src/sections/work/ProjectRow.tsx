import { useLocale } from "../../lib/locale";
import { getProjectCopy } from "../../data/locales/projects";
import { asset } from "../../lib/asset";
import type { Project } from "../../data/projects";
/**
 * Single project row: thumb, copy, tech chips, deep-link anchor.
 * `id` is the single-page `#project-<id>` deep link target with scroll offset.
 */
export default function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { locale, messages } = useLocale();
  const copy = getProjectCopy(locale, project);
  return (
    <li
      id={`project-${project.id}`}
      className="scroll-mt-28 overflow-hidden rounded-m border border-border-subtle bg-surface/80 transition-[border-color,box-shadow] duration-150 hover:border-primary/60 hover:shadow-[0_0_38px_var(--color-glow-primary)]"
    >
      <a
        href={project.demoUrl ?? `#project-${project.id}`}
        target={project.demoUrl ? "_blank" : undefined}
        rel={project.demoUrl ? "noreferrer" : undefined}
        data-tilt="card"
        className="group grid gap-0 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <span className="relative block aspect-video overflow-hidden sm:aspect-auto sm:min-h-56">
          <img
            src={asset(project.thumbnail)}
            alt=""
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
          <span
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,var(--color-surface)_100%)]"
            aria-hidden="true"
          />
          <span className="absolute top-2 left-2 font-mono text-[10px] tracking-[0.18em] text-neon-secondary">
            {String(index + 1).padStart(2, "0")} :: {messages.work.projectStatus[project.status]}
          </span>
        </span>
        <span className="flex min-w-0 flex-col gap-2 p-4 sm:p-5">
          <span className="font-mono text-[10px] tracking-[0.18em] text-neon-secondary uppercase">
            {copy.sector}
          </span>
          <span className="font-display text-[17px] leading-tight font-bold tracking-[0.01em] text-text-primary uppercase">
            {copy.title}
          </span>
          <span className="line-clamp-2 text-[13px] leading-relaxed text-text-secondary">
            {copy.summary ?? copy.description}
          </span>
          <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-xs border border-border-subtle bg-bg/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-text-muted uppercase"
              >
                {tech}
              </span>
            ))}
            <span className="ml-auto font-mono text-[11px] text-primary" aria-hidden="true">
              ↗
            </span>
          </span>
        </span>
      </a>
    </li>
  );
}
