import { AtSign, Briefcase, FolderGit2 } from "lucide-react";
import { profile } from "../../data/profile";
import type { ContactChannel, ContactChannelId } from "../../data/contact";

const ICONS = { email: AtSign, linkedin: Briefcase, github: FolderGit2 } as const;

const HREFS: Record<ContactChannelId, string> = {
  email: `mailto:${profile.email}`,
  linkedin: profile.socials.find((s) => s.label === "LinkedIn")?.href ?? "#contact",
  github: profile.socials.find((s) => s.label === "GitHub")?.href ?? "#contact",
};

const HANDLES: Record<ContactChannelId, string> = {
  email: profile.email,
  linkedin: "linkedin.com/in/imron-rosdiana",
  github: "github.com/imron02",
};

/**
 * One channel card: single anchor, full-card hit area, visible focus.
 * Tap targets ≥44px; glitch hover is enhancement only.
 */
export default function ChannelCard({
  channel,
  external,
}: {
  channel: ContactChannel;
  external: boolean;
}) {
  const Icon = ICONS[channel.id];

  return (
    <li data-reveal data-tilt="card">
      <a
        href={HREFS[channel.id]}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="group flex min-h-11 flex-col gap-2 rounded-m border border-border-subtle bg-surface/70 p-4 transition-[border-color,box-shadow] duration-150 hover:border-primary/60 hover:shadow-[0_0_38px_var(--color-glow-primary)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:p-5"
        aria-label={`${channel.title} — ${HANDLES[channel.id]}`}
      >
        <span className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.18em] text-neon-secondary uppercase">
            {channel.code} :: {channel.state}
          </span>
          <Icon className="size-4 shrink-0 text-neon-secondary" aria-hidden={true} />
        </span>
        <span className="font-display text-[18px] font-bold tracking-[0.02em] text-text-primary uppercase">
          {channel.title}
        </span>
        <span className="font-mono text-[11px] tracking-[0.06em] text-primary">
          {channel.eyebrow}
        </span>
        <span className="text-[12px] leading-relaxed text-text-secondary">
          {channel.description}
        </span>
        <span className="mt-auto truncate pt-1 font-mono text-[11px] text-text-muted">
          {HANDLES[channel.id]}
          <span className="ml-2 text-primary" aria-hidden="true">
            ↗
          </span>
        </span>
      </a>
    </li>
  );
}
