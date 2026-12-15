import { lazy, Suspense } from "react";
import Marquee from "../../components/cyber/Marquee";
import HoloCore from "../../components/three/HoloCore";
import { techInventory } from "../../data/tech";
import { useLocale } from "../../lib/locale";
import FeaturedRail from "./FeaturedRail";
import HeroCopy from "./HeroCopy";
import HeroStage from "./HeroStage";
import StatsStrip from "./StatsStrip";

const CodeRain = lazy(() => import("../../components/cyber/CodeRain"));

/**
 * Home section: boot → scramble eyebrow → glitch H1 → CTAs → HoloCore 3D →
 * workspace frame → tech marquee → stat counters → featured rail.
 * One `<h1>` for the page. Hero text paints first; the 3D chunk lazily mounts
 * after paint and never blocks LCP.
 */
export default function HomeSection() {
  const { messages } = useLocale();
  return (
    <section id="home" aria-labelledby="page-title" className="relative isolate scroll-mt-28">
      <p
        data-reveal="left"
        className="font-mono text-[10px] tracking-[0.22em] text-neon-secondary uppercase"
      >
        {messages.shell.homeEyebrow}
      </p>

      <div className="relative isolate mt-8 grid items-center gap-10 sm:mt-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <Suspense>
          <CodeRain className="absolute inset-0 -z-10 opacity-80" />
        </Suspense>
        <HeroCopy />
        <HeroStage />
      </div>

      <HoloCore className="-mx-4 mt-14 sm:-mx-6 lg:-mx-10" />

      <Marquee
        className="mt-14 border-y border-border-subtle py-3"
        label={messages.shell.coreStack}
      >
        {techInventory.slice(0, 8).map((item) => (
          <span key={item.label} className="flex items-center gap-8">
            <span className="font-hud text-[11px] tracking-[0.22em] text-text-secondary uppercase">
              {item.label}
            </span>
            <span className="font-mono text-[11px] text-primary" aria-hidden="true">
              ::
            </span>
          </span>
        ))}
      </Marquee>

      <StatsStrip />
      <FeaturedRail />
    </section>
  );
}
