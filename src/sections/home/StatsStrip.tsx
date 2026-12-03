import { experience } from "../../data/experience";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";

/**
 * Career telemetry strip. Every number derives from data — no hardcoded
 * duplicates. The `data-counter` hook animates the count-up; the rendered
 * text is already final for reduced-motion and no-JS visitors.
 */
export default function StatsStrip() {
  const companies = new Set(
    experience.filter((item) => !item.parallel).map((item) => item.company),
  );
  const years = Number.parseInt(profile.yearsOfExperience, 10);

  const stats = [
    { label: "Projects shipped", value: projects.length, suffix: "" },
    { label: "Companies", value: companies.size, suffix: "" },
    { label: "Current level", value: profile.level, suffix: "" },
    { label: "Years in the field", value: years, suffix: "+" },
  ];

  return (
    <section className="mt-14 sm:mt-16" aria-labelledby="stats-title">
      <h2 id="stats-title" className="sr-only">
        Career telemetry
      </h2>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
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
