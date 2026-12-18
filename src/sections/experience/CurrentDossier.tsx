import { useLocale } from "../../lib/locale";
import { getExperienceCopy } from "../../data/locales/experience";
import { experience } from "../../data/experience";

/**
 * Current-role summary: active role detail + career counters.
 * Everything derives from `experience`.
 */
export default function CurrentDossier() {
  const { locale, messages } = useLocale();
  const current = experience.find((item) => item.active) ?? experience[0];
  if (!current) return null;
  const copy = getExperienceCopy(locale, current);
  const labels = messages.experience;
  const companies = new Set(experience.filter((i) => !i.parallel).map((i) => i.company));
  const years = 10;
  const stats = [
    { id: "roles", value: experience.length },
    { id: "orgs", value: companies.size },
    { id: "years", value: years },
  ] as const;

  return (
    <aside
      aria-label={labels.dossierName}
      className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5 lg:sticky lg:top-24 lg:self-start"
    >
      <p className="font-body text-[11px] font-semibold tracking-[0.08em] text-text-secondary uppercase">
        {labels.dossier}
      </p>
      <p className="mt-3 font-body text-[16px] font-semibold text-text-primary">{copy.role}</p>
      <p className="mt-1 font-body text-[12px] font-medium text-neon-secondary">
        {copy.company} · {copy.start} → {copy.end}
      </p>
      {copy.summary && (
        <p className="mt-3 text-[13px] leading-relaxed text-text-secondary">{copy.summary}</p>
      )}
      {copy.achievements && (
        <div className="mt-3">
          <h3
            id="current-role-responsibilities"
            className="font-mono text-[10px] tracking-[0.14em] text-neon-secondary uppercase"
          >
            {labels.responsibilities}
          </h3>
          <ul
            aria-labelledby="current-role-responsibilities"
            className="mt-1.5 flex flex-col gap-1.5"
          >
            {copy.achievements.map((achievement, index) => (
              <li
                key={`${current.start}-${index}`}
                className="flex gap-2 text-[13px] leading-relaxed text-text-secondary"
              >
                <span className="text-primary" aria-hidden="true">
                  ▸
                </span>
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      )}
      <dl className="mt-4 flex gap-6 border-t border-border-subtle pt-4">
        {stats.map((stat) => (
          <div key={stat.id}>
            <dt className="font-body text-[11px] font-medium text-text-secondary">
              {labels.stats[stat.id]}
            </dt>
            <dd className="mt-1 font-display text-[22px] leading-none font-black text-text-primary">
              <span data-counter={String(stat.value)}>{stat.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
