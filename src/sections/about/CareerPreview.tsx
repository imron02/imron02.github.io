import { experience } from "../../data/experience";

const PREVIEW_COUNT = 3;

/**
 * Career preview rows: newest roles first, counters derive from `experience`.
 * Full history lives in the experience section; this block links there.
 */
export default function CareerPreview() {
  const rows = experience.slice(0, PREVIEW_COUNT);

  return (
    <div className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-hud text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">
          Career preview · {experience.length} roles
        </p>
        <a
          href="#experience"
          data-magnetic="0.16"
          className="font-hud text-[10px] font-semibold tracking-[0.18em] text-primary uppercase hover:text-primary-hover"
        >
          Open career log →
        </a>
      </div>
      <ol className="mt-4 flex flex-col gap-3">
        {rows.map((item) => (
          <li
            key={`${item.company}-${item.start}`}
            data-reveal
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border-subtle pb-3 last:border-b-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="truncate font-display text-[13px] font-bold tracking-[0.04em] text-text-primary uppercase">
                {item.role}
                <span className="text-text-muted"> · {item.company}</span>
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
                {item.technologies.slice(0, 3).join(" · ")}
              </p>
            </div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-neon-secondary uppercase">
              {item.start} → {item.end}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
