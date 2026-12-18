import { lazy, Suspense } from "react";
import { getProfileCopy } from "../../data/locales/profile";
import { useLocale } from "../../lib/locale";
import CareerPreview from "./CareerPreview";
import IdentityBlock from "./IdentityBlock";
import ToolkitGrid from "./ToolkitGrid";

const AboutReel = lazy(() => import("./AboutReel"));

/**
 * About section: identity, portrait showreel, career preview, toolkit.
 * One `<h2>`; subheads stay `<h3>` for heading order. Motion via shared
 * `data-reveal` / `data-scramble` / `data-counter` / `data-tilt` hooks.
 */
export default function AboutSection() {
  const { locale, messages } = useLocale();
  const copy = getProfileCopy(locale);
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-28 border-t border-border-subtle py-16 lg:py-24"
    >
      <p
        data-reveal="left"
        className="font-mono text-[10px] tracking-[0.22em] text-neon-secondary uppercase"
      >
        {messages.shell.aboutEyebrow}
      </p>
      <h2
        id="about-title"
        data-reveal
        className="mt-3 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        {messages.about.heading}
      </h2>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        {copy.aboutIntro}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:items-start lg:gap-12">
        <div data-reveal className="min-w-0 lg:col-start-1 lg:row-start-1">
          <IdentityBlock />
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-stretch">
          <div data-reveal="right" className="lg:sticky lg:top-24">
            <div id="reel" className="scroll-mt-28">
              <Suspense fallback={null}>
                <AboutReel />
              </Suspense>
            </div>
          </div>
        </div>

        <div className="grid min-w-0 gap-4 lg:col-start-1 lg:row-start-2 xl:grid-cols-2">
          <div data-reveal className="min-w-0">
            <CareerPreview />
          </div>
          <div data-reveal="right" className="min-w-0">
            <ToolkitGrid />
          </div>
        </div>
      </div>
    </section>
  );
}
