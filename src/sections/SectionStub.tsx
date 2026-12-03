import type { ReactNode } from "react";

export interface SectionStubProps {
  id: string;
  index: string;
  title: string;
  description: string;
  heading?: "h1" | "h2";
  children?: ReactNode;
}

/**
 * Temporary mount point for a section that has not been built yet. It keeps
 * the anchor target, the heading order, and the scroll offset honest while the
 * real sections replace it one file at a time.
 */
export default function SectionStub({
  id,
  index,
  title,
  description,
  heading: Heading = "h2",
  children,
}: SectionStubProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative isolate scroll-mt-28 border-t border-border-subtle py-16 lg:py-24"
    >
      <p
        data-reveal="left"
        className="font-mono text-[10px] tracking-[0.22em] text-neon-secondary uppercase"
      >
        {"//"} {index} :: {id.toUpperCase()}
      </p>
      <Heading
        id={`${id}-title`}
        data-reveal
        className="mt-2 font-display text-[clamp(1.8rem,4.4vw,2.8rem)] font-black tracking-tight text-text-primary uppercase"
      >
        {title}
      </Heading>
      <p data-reveal className="mt-3 max-w-[52ch] text-[14px] leading-relaxed text-text-secondary">
        {description}
      </p>
      {children}
    </section>
  );
}
