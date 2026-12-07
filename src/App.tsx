import Backdrop from "./components/cyber/Backdrop";
import BootOverlay from "./components/cyber/BootOverlay";
import Reticle from "./components/cyber/Reticle";
import ScrollProgress from "./components/cyber/ScrollProgress";
import SiteFooter from "./components/site/SiteFooter";
import SiteHeader, { NAV_ITEMS } from "./components/site/SiteHeader";
import { useActiveSection } from "./hooks/useActiveSection";
import { useInteractionFeedback } from "./hooks/useInteractionFeedback";
import { useMotion } from "./lib/motion/useMotion";
import HomeSection from "./sections/home/HomeSection";
import AboutSection from "./sections/about/AboutSection";
import ContactSection from "./sections/contact/ContactSection";
import ExperienceSection from "./sections/experience/ExperienceSection";
import SkillsSection from "./sections/skills/SkillsSection";
import WorkSection from "./sections/work/WorkSection";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const active = useActiveSection(SECTION_IDS);
  useMotion();
  useInteractionFeedback();

  return (
    <>
      <Backdrop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-s focus:border focus:border-primary focus:bg-surface focus:px-4 focus:py-2 focus:font-hud focus:text-[11px] focus:tracking-[0.16em] focus:text-primary focus:uppercase"
      >
        Skip to content
      </a>
      <BootOverlay />
      <div className="relative flow-root overflow-x-clip">
        <div className="w-full px-4 pb-16 sm:px-6 lg:px-10">
          <SiteHeader active={active} />
          <main id="main" className="relative z-10">
            <HomeSection />
            <AboutSection />
            <WorkSection />
            <SkillsSection />
            <ExperienceSection />
            <ContactSection />
          </main>
          <SiteFooter active={active} />
        </div>
      </div>
      <ScrollProgress />
      <Reticle />
    </>
  );
}
