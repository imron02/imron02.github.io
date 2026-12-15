import { useLocale, formatMessage } from "../../lib/locale";
import { experience } from "../../data/experience";
import { getExperienceCopy } from "../../data/locales/experience";

const PREVIEW_COUNT = 3;

/**
 * Career preview rows: newest roles first, counters derive from `experience`.
 * Full history lives in the experience section; this block links there.
 */
export default function CareerPreview() {
  const { locale, messages } = useLocale();
  const rows = experience.slice(0, PREVIEW_COUNT);

  return (
    <div className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-body text-[11px] font-medium tracking-[0.08em] text-text-secondary">
          {formatMessage(messages.shell.careerPreview, { count: experience.length })}
        </p>
        <a
          href="#experience"
          data-magnetic="0.16"
          className="font-body text-[11px] font-semibold tracking-[0.04em] text-primary hover:text-primary-hover"
        >
          {messages.shell.careerLink}
        </a>
      </div>
      <ol className="mt-4 flex flex-col gap-3">
        {rows.map((item) => {
          const copy = getExperienceCopy(locale, item);
          return (
            <li
              key={`${item.company}-${item.start}`}
              data-reveal
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border-subtle pb-3 last:border-b-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="truncate font-body text-[14px] font-semibold text-text-primary">
                  {copy.role}
                  <span className="font-normal text-text-secondary"> · {copy.company}</span>
                </p>
                <p className="mt-1 font-body text-[11px] leading-normal text-text-secondary">
                  {item.technologies.slice(0, 3).join(" · ")}
                </p>
              </div>
              <p className="font-body text-[11px] font-medium text-neon-secondary">
                {copy.start} → {copy.end}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
