import { BrainCircuit, Layers, Network } from "lucide-react";
import { researchThreads, scanEntries, scoutingTags } from "../../data/skills";

/**
 * Research log: active threads + scan feed. All rows derive from
 * `researchThreads` / `scanEntries` / `scoutingTags`.
 */
export default function ResearchLog() {
  const threadIcon = { "brain-circuit": BrainCircuit, layers: Layers, network: Network } as const;

  return (
    <div data-reveal className="rounded-m border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-hud text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">
          Research log · {researchThreads.length} threads
        </p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Scouting tags">
          {scoutingTags.map((tag) => (
            <li
              key={tag}
              className="rounded-xs border border-border-subtle bg-bg/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-text-muted uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-4 grid gap-3 lg:grid-cols-3">
        {researchThreads.map((thread) => {
          const Icon = threadIcon[thread.icon];
          return (
            <li
              key={thread.id}
              data-reveal
              className="rounded-s border border-border-subtle bg-bg/60 p-3"
            >
              <p className="flex items-center gap-2 font-hud text-[10px] font-bold tracking-widest text-text-primary uppercase">
                <Icon className="size-4 shrink-0 text-neon-secondary" aria-hidden={true} />
                {thread.title}
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-text-secondary">
                {thread.descriptionShort}
              </p>
              <p className="mt-2 font-mono text-[9px] tracking-[0.16em] text-primary uppercase">
                ◈ {thread.milestone}
              </p>
            </li>
          );
        })}
      </ul>
      <ol className="mt-4 border-t border-border-subtle pt-3">
        {scanEntries.map((entry) => (
          <li
            key={entry.id}
            className="flex items-center justify-between gap-3 border-b border-border-subtle py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase last:border-b-0"
          >
            <span className={entry.ok ? "text-success" : "text-text-muted"} aria-hidden="true">
              {entry.mark}
            </span>
            <span className="flex-1 truncate text-text-secondary">{entry.name}</span>
            <span className="hidden text-text-muted sm:inline">{entry.state}</span>
            <span className="text-text-muted">{entry.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
