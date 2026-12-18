import { BrainCircuit, Layers, Network } from "lucide-react";
import { researchThreads, scanEntries, scoutingTags } from "../../data/skills";
import { researchCopyId, scanStateCopyId, scoutingTagCopyId } from "../../data/locales/skills";
import type { Locale } from "../../lib/localePreference";
import type { Messages } from "../../data/locales/messages";
import { formatMessage } from "../../lib/locale";

export default function ResearchLog({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages["skills"];
}) {
  const threadIcon = { "brain-circuit": BrainCircuit, layers: Layers, network: Network } as const;
  const localized = locale === "id";
  return (
    <div data-reveal className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-body text-[11px] font-semibold tracking-[0.08em] text-text-secondary uppercase">
          {formatMessage(messages.logHeading, { count: researchThreads.length })}
        </p>
        <ul className="flex flex-wrap gap-1.5" aria-label={messages.tagsLabel}>
          {scoutingTags.map((tag) => (
            <li
              key={tag}
              className="rounded-xs border border-border-subtle bg-bg/60 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-text-secondary uppercase"
            >
              {localized ? scoutingTagCopyId[tag] : tag}
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-4 grid gap-3 lg:grid-cols-3">
        {researchThreads.map((thread) => {
          const Icon = threadIcon[thread.icon];
          const copy = localized ? (researchCopyId[thread.id] ?? thread) : thread;
          return (
            <li
              key={thread.id}
              data-reveal
              className="rounded-s border border-border-subtle bg-bg/60 p-3"
            >
              <p className="flex items-center gap-2 font-body text-[12px] font-semibold tracking-[0.02em] text-text-primary uppercase">
                <Icon className="size-4 shrink-0 text-neon-secondary" aria-hidden={true} />
                {copy.title}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">
                {copy.descriptionShort}
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.08em] text-primary uppercase">
                ◈ {copy.milestone}
              </p>
            </li>
          );
        })}
      </ul>
      <ol className="mt-4 border-t border-border-subtle pt-3">
        {scanEntries.map((entry) => (
          <li
            key={entry.id}
            className="flex items-center justify-between gap-3 border-b border-border-subtle py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase last:border-b-0"
          >
            <span className={entry.ok ? "text-success" : "text-text-secondary"} aria-hidden="true">
              {entry.mark}
            </span>
            <span className="flex-1 truncate text-text-secondary">{entry.name}</span>
            <span className="hidden text-text-secondary sm:inline">
              {localized ? scanStateCopyId[entry.id] : entry.state}
            </span>
            <span className="text-text-secondary">{entry.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
