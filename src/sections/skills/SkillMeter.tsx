import type { SkillCategory } from "../../data/skills";
import type { Messages } from "../../data/locales/messages";
import { formatMessage } from "../../lib/locale";

export default function SkillMeter({
  category,
  title,
  rank,
  messages,
}: {
  category: SkillCategory;
  title: string;
  rank: string;
  messages: Messages["skills"];
}) {
  const active = category.artifacts.filter((a) => a.inActiveUse).length;
  const total = category.artifacts.length;
  const percent = total === 0 ? 0 : Math.round((active / total) * 100);
  const values = { category: title, percent, active, total };
  return (
    <div
      role="progressbar"
      aria-label={formatMessage(messages.progressName, { category: title })}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={formatMessage(messages.meterCaptions.valueText, values)}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-body text-[11px] font-medium tracking-[0.04em] text-text-secondary">
          {messages.meterCaptions.label}
        </span>
        <span className="font-display text-[20px] leading-none font-black text-text-primary">
          <span data-counter={String(percent)} data-suffix="%">
            {percent}%
          </span>
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-xs bg-[color-mix(in_srgb,var(--color-text-primary)_7%,transparent)]">
        <span
          data-reveal-mask
          className="block h-full rounded-[inherit] bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1.5 font-mono text-[10px] tracking-[0.08em] text-text-secondary">
        {formatMessage(messages.meterCaptions.count, { active, total })} · {rank}
      </p>
    </div>
  );
}
