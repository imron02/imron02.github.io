import { projects } from "../../data/projects";

/**
 * Sticky project summary on desktop, stacked under the list on mobile.
 * Counts derive from data.
 */
export default function ProjectDossier() {
  const featured = projects.filter((p) => p.featured);
  const total = projects.length;

  return (
    <aside
      aria-label="Project archive summary"
      className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5 lg:sticky lg:top-24 lg:self-start"
    >
      <p className="font-body text-[11px] font-semibold tracking-[0.08em] text-text-secondary uppercase">
        Project archive
      </p>
      <dl className="mt-4 flex flex-col gap-3">
        {[
          { label: "Total projects", value: total },
          { label: "Featured", value: featured.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between gap-2 border-b border-border-subtle pb-2 last:border-b-0 last:pb-0"
          >
            <dt className="font-body text-[11px] font-medium text-text-secondary">{stat.label}</dt>
            <dd className="font-display text-[22px] leading-none font-black text-text-primary">
              <span data-counter={String(stat.value)}>{stat.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
