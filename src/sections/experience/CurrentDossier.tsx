import { experience } from "../../data/experience";

/**
 * Current-role dossier: active quest detail + career counters.
 * Everything derives from `experience`.
 */
export default function CurrentDossier() {
  const current = experience.find((item) => item.active) ?? experience[0];
  const companies = new Set(experience.filter((i) => !i.parallel).map((i) => i.company));
  const years = 10;

  return (
    <aside
      aria-label="Current assignment dossier"
      className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5 lg:sticky lg:top-24 lg:self-start"
    >
      <p className="font-hud text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">
        Dossier {"//"} current assignment
      </p>
      <p className="mt-3 font-display text-[16px] font-bold tracking-[0.02em] text-text-primary uppercase">
        {current.role}
      </p>
      <p className="mt-1 font-hud text-[11px] tracking-widest text-neon-secondary uppercase">
        {current.company} · {current.start} → {current.end}
      </p>
      {current.summary && (
        <p className="mt-3 text-[12px] leading-relaxed text-text-secondary">{current.summary}</p>
      )}
      {current.achievements && (
        <ul className="mt-3 flex flex-col gap-1.5">
          {current.achievements.map((achievement) => (
            <li
              key={achievement}
              className="flex gap-2 text-[12px] leading-relaxed text-text-secondary"
            >
              <span className="text-primary" aria-hidden="true">
                ▸
              </span>
              {achievement}
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-4 flex gap-6 border-t border-border-subtle pt-4">
        {[
          { label: "Roles", value: experience.length },
          { label: "Orgs", value: companies.size },
          { label: "Years", value: years },
        ].map((stat) => (
          <div key={stat.label}>
            <dt className="font-mono text-[9px] tracking-[0.18em] text-text-muted uppercase">
              {stat.label}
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
