import { experience } from "../../data/experience";

/**
 * Timeline rail: SVG spine drawn with scroll scrub on every breakpoint.
 * Desktop adds a CSS 3D depth rail beside it; mobile collapses to a flat
 * left rule with static nodes. Reduced motion renders the line fully drawn.
 */
export default function TimelineRail() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute inset-0 lg:perspective-[1000px]">
        <svg
          viewBox="0 0 60 800"
          preserveAspectRatio="none"
          role="presentation"
          className="h-full w-full lg:max-h-225 lg:w-15 lg:transform-[rotateX(8deg)_translateZ(30px)]"
          data-draw
        >
          <line
            x1="30"
            y1="0"
            x2="30"
            y2="800"
            stroke="var(--color-border)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            data-timeline-path
            d="M30 0 V800"
            fill="none"
            stroke="var(--color-neon-primary)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 8px var(--color-glow-primary))" }}
          />
          {experience.map((item, index) => {
            const y = 40 + index * ((800 - 80) / Math.max(1, experience.length - 1));
            return (
              <circle
                key={`${item.company}-${item.start}`}
                cx="30"
                cy={y}
                r="6"
                className="hidden lg:block"
                fill="var(--color-neon-secondary)"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
