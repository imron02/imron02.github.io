import { projects, type ProjectFilter as Filter } from "../../data/projects";
import { cn } from "../../lib/cn";

const FILTERS: Array<{ id: Filter | "all"; label: string }> = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "fullstack", label: "Fullstack" },
  { id: "labs", label: "Labs" },
];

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
  const countFor = (id: Filter | "all"): number =>
    id === "all" ? projects.length : projects.filter((p) => p.filters.includes(id)).length;

  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="sr-only">Filter projects by discipline</legend>
      {FILTERS.map((filter) => {
        const selected = active === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(filter.id)}
            aria-pressed={selected}
            className={cn(
              "rounded-xs border px-3 py-1.5 font-hud text-[10px] font-semibold tracking-[0.16em] uppercase transition-[border-color,color,background-color,box-shadow] duration-150",
              selected
                ? "border-primary bg-tint-primary text-primary shadow-[0_0_18px_var(--color-glow-primary)]"
                : "border-border-subtle bg-surface/60 text-text-muted hover:border-primary/50 hover:text-text-primary",
            )}
          >
            {filter.label}
            <span className="ml-1.5 font-mono text-[10px]" aria-hidden="true">
              {countFor(filter.id)}
            </span>
            <span className="sr-only">({countFor(filter.id)} projects)</span>
          </button>
        );
      })}
      {active !== "all" && (
        <button
          type="button"
          onClick={() => onChange("all")}
          className="font-hud text-[10px] font-semibold tracking-[0.18em] text-secondary uppercase underline-offset-4 hover:underline"
        >
          Reset
        </button>
      )}
    </fieldset>
  );
}
