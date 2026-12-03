import { projects } from "../../data/projects";

/**
 * Sticky dossier on desktop, stacked under the list on mobile.
 * Featured + tiered projects; counts derive from data.
 */
export default function ProjectDossier() {
  const featured = projects.filter((p) => p.featured);
  const recommended = projects.filter((p) => p.tier === "recommended");
  const total = projects.length;

  return (
    <aside
      aria-label="Archive dossier"
      className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5 lg:sticky lg:top-24 lg:self-start"
    >
      <p className="font-hud text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">
        Dossier {"//"} archive status
      </p>
      <dl className="mt-4 flex flex-col gap-3">
        {[
          { label: "Total quests", value: total },
          { label: "Featured", value: featured.length },
          { label: "Recommended", value: recommended.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between gap-2 border-b border-border-subtle pb-2 last:border-b-0 last:pb-0"
          >
            <dt className="font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
              {stat.label}
            </dt>
            <dd className="font-display text-[22px] leading-none font-black text-text-primary">
              <span data-counter={String(stat.value)}>{stat.value}</span>
            </dd>
          </div>
        ))}
      </dl>
      {recommended.length > 0 && (
        <div className="mt-4 border-t border-border-subtle pt-4">
          <p className="font-mono text-[10px] tracking-[0.18em] text-accent-gold uppercase">
            ★ Recommended
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {recommended.map((project) => (
              <li key={project.id}>
                <a
                  href={`#project-${project.id}`}
                  className="font-hud text-[10px] font-semibold tracking-widest text-text-secondary uppercase hover:text-primary"
                >
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
