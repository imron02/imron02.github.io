import { useCallback, useLayoutEffect, useState } from "react";
import Backdrop from "./components/cyber/Backdrop";
import { useViewMode } from "./story/useViewMode";
import Reticle from "./components/cyber/Reticle";
import ScrollProgress from "./components/cyber/ScrollProgress";
import SiteFooter from "./components/site/SiteFooter";
import SiteHeader from "./components/site/SiteHeader";
import { SECTION_IDS } from "./data/locales/messages";
import { messagesByLocale } from "./data/locales/messages";
import { LocaleContext } from "./lib/locale";
import { readLocalePreference, writeLocalePreference, type Locale } from "./lib/localePreference";
import { getLoadedMotion } from "./lib/motion/loadMotion";
import { useActiveSection } from "./hooks/useActiveSection";
import { useInteractionFeedback } from "./hooks/useInteractionFeedback";
import { useMotion } from "./lib/motion/useMotion";
import Story from "./story/Story";
import AboutSection from "./sections/about/AboutSection";
import ContactSection from "./sections/contact/ContactSection";
import ExperienceSection from "./sections/experience/ExperienceSection";
import SkillsSection from "./sections/skills/SkillsSection";
import WorkSection from "./sections/work/WorkSection";

const METADATA_DESCRIPTION = 'meta[name="description"]';

export default function App() {
  const [locale, setLocaleState] = useState<Locale>(readLocalePreference);
  const active = useActiveSection(SECTION_IDS);
  const [mode, setMode] = useViewMode();
  useMotion(mode !== "static");
  useInteractionFeedback();

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;
      getLoadedMotion()?.stopLocalizedTextMotion();
      writeLocalePreference(nextLocale);
      setLocaleState(nextLocale);
    },
    [locale],
  );
  const messages = messagesByLocale[locale];

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages.meta.title;
    document
      .querySelector<HTMLMetaElement>(METADATA_DESCRIPTION)
      ?.setAttribute("content", messages.meta.description);
    getLoadedMotion()?.syncLocalizedTextMotion();
  }, [locale, messages]);

  return (
    <LocaleContext.Provider value={{ locale, messages, setLocale }}>
      <>
        <Backdrop />
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-s focus:border focus:border-primary focus:bg-surface focus:px-4 focus:py-2 focus:font-hud focus:text-[11px] focus:tracking-[0.16em] focus:text-primary focus:uppercase"
        >
          {locale === "id" ? "Lewati animasi" : "Skip animation"}
        </a>

        <div className="relative flow-root overflow-x-clip">
          <div className="w-full px-4 pb-16 sm:px-6 lg:px-10">
            <SiteHeader active={active} mode={mode} onMode={setMode} />
            <main id="main" className="relative z-10">
              <Story mode={mode} onFail={() => setMode("static", false)} />
              <ContactSection />
              <AboutSection />
              <WorkSection />
              <SkillsSection />
              <ExperienceSection />
            </main>
            <SiteFooter active={active} />
          </div>
        </div>
        <ScrollProgress />
        <Reticle />
      </>
    </LocaleContext.Provider>
  );
}
