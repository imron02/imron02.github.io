import { useLocale } from "../../lib/locale";
import { getContactChannel, getContactCopy, contactChannels } from "../../data/locales/contact";
import ChannelCard from "./ChannelCard";
import { ChapterNav } from "../../story/Story";
import { chapters } from "../../data/story";
import { asset } from "../../lib/asset";
import { CV_PATH } from "../../lib/cv";
import ContactPortal from "./ContactPortal";
import ContactTerminal from "./ContactTerminal";

/**
 * Contact section: typing terminal, channel cards, CSS 3D portal, magnetic
 * mailto CTA. Links resolve from data; no pin, no horizontal scroll.
 */
export default function ContactSection() {
  const { locale, messages } = useLocale();
  const copy = getContactCopy(locale);
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-28 border-t border-border-subtle py-16 lg:py-24"
    >
      <p
        data-reveal="left"
        className="font-mono text-[11px] tracking-[0.18em] text-neon-secondary uppercase"
      >
        {"//"} 06 :: {messages.contact.eyebrow}
      </p>
      <h2
        id="contact-title"
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight whitespace-pre-line text-text-primary uppercase"
      >
        {chapters[5].body[locale]}
      </h2>

      <div className="mt-8">
        <ContactTerminal />
      </div>

      <div className="mt-8">
        <p
          data-reveal
          className="font-mono text-[11px] tracking-[0.14em] text-neon-secondary uppercase"
        >
          {copy.channels.eyebrow}
        </p>
        <h3
          data-reveal
          className="mt-2 font-display text-[clamp(1.3rem,2.8vw,1.8rem)] font-bold tracking-tight text-text-primary uppercase"
        >
          {copy.channels.title}
        </h3>
        <p
          data-reveal
          className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary"
        >
          {copy.channels.intro} {copy.channels.meta}
        </p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {contactChannels.map((channel) => (
            <ChannelCard
              key={channel.id}
              channel={getContactChannel(locale, channel)}
              external={channel.id !== "email"}
            />
          ))}
        </ul>
      </div>

      <ContactPortal />
      <div className="flex gap-5 py-5">
        <a href={asset(CV_PATH)} download>
          {messages.shell.cv}
        </a>
        <a href="#home">↑ {messages.nav.home}</a>
      </div>
      <ChapterNav index={5} />
    </section>
  );
}
