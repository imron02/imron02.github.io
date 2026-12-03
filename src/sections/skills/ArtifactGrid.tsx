import {
  Boxes,
  BrainCircuit,
  FileCode,
  Layers,
  PackageCheck,
  PanelTop,
  Radar,
  Route,
  ScanEye,
  WandSparkles,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { asset } from "../../lib/asset";
import type { ArtifactIcon, SkillArtifact } from "../../data/skills";
import Badge from "../../components/ui/Badge";

const ICONS: Record<ArtifactIcon, LucideIcon> = {
  route: Route,
  boxes: Boxes,
  "panel-top": PanelTop,
  webhook: Webhook,
  "file-code": FileCode,
  "package-check": PackageCheck,
  "brain-circuit": BrainCircuit,
  layers: Layers,
  radar: Radar,
  "wand-sparkles": WandSparkles,
  "scan-eye": ScanEye,
};

/**
 * Artifact cards for one category. Logos resolve through `asset()`; icon-only
 * artifacts use lucide glyphs. No hover-only content — everything readable
 * static, tilt is fine-pointer enhancement via `data-tilt`.
 */
export default function ArtifactGrid({ artifacts }: { artifacts: SkillArtifact[] }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
      {artifacts.map((artifact) => {
        const Icon = artifact.icon ? ICONS[artifact.icon] : null;
        return (
          <li
            key={artifact.id}
            data-reveal
            data-tilt="card"
            className="rounded-s border border-border-subtle bg-bg/60 p-3 transition-[border-color,box-shadow] duration-150 hover:border-primary/50 hover:shadow-[0_0_24px_var(--color-glow-primary)]"
          >
            <div className="flex items-center gap-2.5">
              {artifact.logo ? (
                <img
                  src={asset(`images/tech/${artifact.logo}.png`)}
                  alt=""
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="size-8 shrink-0 object-contain"
                />
              ) : Icon ? (
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xs border border-border-subtle bg-surface text-neon-secondary">
                  <Icon className="size-4" aria-hidden={true} />
                </span>
              ) : null}
              <div className="min-w-0">
                <p className="truncate font-hud text-[11px] font-bold tracking-[0.08em] text-text-primary uppercase">
                  {artifact.name}
                </p>
                <p className="font-mono text-[9px] tracking-[0.16em] text-text-muted">
                  {artifact.code}
                </p>
              </div>
              {artifact.signature && (
                <Badge tone="gold" className="ml-auto">
                  ★
                </Badge>
              )}
            </div>
            <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-text-secondary">
              {artifact.description}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
