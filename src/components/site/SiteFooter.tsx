import { cn } from "../../lib/cn";
import { profile } from "../../data/profile";
import Marquee from "../cyber/Marquee";
import { NAV_ITEMS } from "./SiteHeader";

interface SiteFooterProps {
  active: string;
}

const ticker = [
  profile.availability,
  `${profile.locationShort} · ${profile.utcOffsetLabel}`,
  `${profile.yearsOfExperience} shipping web`,
  profile.specializationLabel,
  "NO TEMPLATE",
].join("  //  ");

export default function SiteFooter({ active }: SiteFooterProps) {
  return (
    <footer className="mt-16 sm:mt-20">
      <div
        className="h-px bg-[linear-gradient(90deg,transparent,var(--color-neon-primary)_35%,var(--color-neon-secondary)_65%,transparent)]"
        aria-hidden="true"
      />
      <Marquee className="border-y border-border-subtle py-3">
        <span className="font-mono text-[11px] tracking-[0.14em] text-text-secondary uppercase">
          {ticker}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase"> ▸ </span>
        <span className="font-hud text-[11px] tracking-[0.14em] text-neon-secondary uppercase">
          SYSTEM ONLINE
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-text-secondary uppercase">
          {"//"}
        </span>
      </Marquee>
      <div className="flex flex-col gap-8 py-8 sm:py-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-[42ch]">
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-[15px] font-bold tracking-[0.04em] text-text-primary uppercase"
          >
            <span
              className="grid size-6 place-items-center rounded-xs border border-primary/50 bg-tint-primary text-[10px] text-primary shadow-[0_0_14px_var(--color-glow-primary)]"
              aria-hidden="true"
            >
              ◆
            </span>
            Imron<span className="text-primary">::</span>World
          </a>
          <p className="mt-4 font-mono text-[12px] leading-relaxed tracking-[0.04em] text-text-secondary uppercase">
            DESIGNED AS A PLAYABLE PORTFOLIO — NO TEMPLATE, NO GENERIC DASHBOARD
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-3 lg:gap-x-16"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={item.id === active ? "location" : undefined}
              className={cn(
                "flex min-h-11 items-center font-body text-[12px] tracking-[0.04em] uppercase lg:min-h-8",
                item.id === active
                  ? "font-semibold text-primary"
                  : "font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="lg:text-right">
          <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-success uppercase lg:justify-end">
            <span className="relative grid size-1.5 place-items-center" aria-hidden="true">
              <span className="absolute size-1.5 rounded-full bg-success motion-safe:animate-status-ping" />
              <span className="size-1.5 rounded-full bg-success" />
            </span>
            {profile.availability}
          </p>
          <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-text-secondary uppercase">
            {profile.locationShort} · {profile.utcOffsetLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}
