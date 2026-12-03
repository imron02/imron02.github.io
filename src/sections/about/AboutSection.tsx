import CareerPreview from "./CareerPreview";
import IdentityBlock from "./IdentityBlock";
import PortraitStack from "./PortraitStack";
import ToolkitGrid from "./ToolkitGrid";

/**
 * About section: identity, CSS 3D portrait, career preview, toolkit.
 * One `<h2>`; subheads stay `<h3>` for heading order. Motion via shared
 * `data-reveal` / `data-scramble` / `data-counter` / `data-tilt` hooks.
 */
export default function AboutSection() {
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
        {"//"} 02 :: ABOUT
      </p>
      <h2
        id="about-title"
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        The <span className="text-primary">operator</span>
      </h2>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        Human behind the HUD. Identity, signal strength, and the modules currently equipped.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <div data-reveal>
          <IdentityBlock />
        </div>
        <div data-reveal="right">
          <PortraitStack />
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <div data-reveal>
          <CareerPreview />
        </div>
        <div data-reveal="right">
          <ToolkitGrid />
        </div>
      </div>
    </section>
  );
}
