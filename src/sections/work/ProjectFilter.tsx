import { projects, type ProjectFilter as Filter } from "../../data/projects";
import { useLocale, formatMessage } from "../../lib/locale";
import { cn } from "../../lib/cn";

const FILTER_IDS: Array<Filter | "all"> = ["all", "web", "mobile", "fullstack", "labs"];

/**
 * Category filter: real client state, counts derive from `projects`.
 * Entrance animations stay off here — Flip reflow only, no re-trigger.
 */
export default function ProjectFilter({
  active,
  onChange,
}: {
  active: Filter | "all";
  onChange: (filter: Filter | "all") => void;
}) {
  const { messages } = useLocale();
  const countFor = (id: Filter | "all"): number =>
    id === "all" ? projects.length : projects.filter((p) => p.filters.includes(id)).length;

  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="sr-only">{messages.work.filterLegend}</legend>
      {FILTER_IDS.map((id) => {
        const selected = active === id;
        const label = id === "all" ? messages.work.filters.all : messages.work.filters[id];
        const count = countFor(id);
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={selected}
            className={cn(
              "min-h-11 rounded-xs border px-3 py-1.5 font-hud text-[10px] font-semibold tracking-[0.16em] uppercase transition-[border-color,color,background-color,box-shadow] duration-150",
              selected
                ? "border-primary bg-tint-primary text-primary shadow-[0_0_18px_var(--color-glow-primary)]"
                : "border-border-subtle bg-surface/60 text-text-muted hover:border-primary/50 hover:text-text-primary",
            )}
          >
            {label}
            <span className="ml-1.5 font-mono text-[10px]" aria-hidden="true">
              {count}
            </span>
            <span className="sr-only">{formatMessage(messages.work.projectCount, { count })}</span>
          </button>
        );
      })}
      {active !== "all" && (
        <button
          type="button"
          onClick={() => onChange("all")}
          className="font-hud text-[10px] font-semibold tracking-[0.18em] text-secondary uppercase underline-offset-4 hover:underline"
        >
          {messages.work.reset}
        </button>
      )}
    </fieldset>
  );
}
