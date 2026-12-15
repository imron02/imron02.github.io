import { experience } from "../../data/experience";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { useLocale } from "../../lib/locale";

/**
 * Career telemetry strip. Every number derives from data — no hardcoded
 * duplicates. The `data-counter` hook animates the count-up; the rendered
 * text is already final for reduced-motion and no-JS visitors.
 */
export default function StatsStrip() {
  const { messages } = useLocale();
  const companies = new Set(
    experience.filter((item) => !item.parallel).map((item) => item.company),
  );
  const years = Number.parseInt(profile.yearsOfExperience, 10);

  const stats = [
    { id: "projects", label: messages.home.statProjects, value: projects.length, suffix: "" },
    { id: "companies", label: messages.home.statCompanies, value: companies.size, suffix: "" },
    { id: "years", label: messages.home.statYears, value: years, suffix: "+" },
  ];

  return (
    <section className="mt-14 sm:mt-16" aria-labelledby="stats-title">
      <h2 id="stats-title" className="sr-only">
        {messages.shell.statsHeading}
      </h2>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            data-reveal
            className="flex flex-col-reverse rounded-m border border-border-subtle bg-surface/70 p-4 backdrop-blur-sm sm:p-5"
          >
            <dt className="mt-2 font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
              {stat.label}
            </dt>
            <dd className="font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-none font-black text-text-primary">
              <span data-counter={String(stat.value)} data-suffix={stat.suffix || undefined}>
                {stat.value}
                {stat.suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
