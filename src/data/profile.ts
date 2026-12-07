export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  title: string;
  level: number;
  rank: string;
  reel: {
    title: string;
    durationLabel: string;
    src: string;
    poster: string;
  };
  locationShort: string;
  timeZone: string;
  utcOffsetLabel: string;
  email: string;
  website: string;
  yearsOfExperience: string;
  specializationLabel: string;
  country: string;
  currentFocus: string;
  alignment: string;
  preferredStack: string;
  workMode: string;
  achievements: number;
  completion: number;
  tagline: string;
  bio: string;
  aboutIntro: string;
  availability: string;
  session: { index: number; name: string };
  companion: { name: string; role: string; lines: string[] };
  socials: SocialLink[];
}

const email = "imron02@gmail.com";

export const profile: Profile = {
  name: "Imron Rosdiana",
  title: "Senior Frontend Engineer",
  level: 32,
  rank: "A",
  reel: {
    title: "Beyond the Code",
    durationLabel: "2:24",
    src: "videos/beyond-the-code-720.mp4",
    poster: "images/about-reel-poster.webp",
  },
  locationShort: "Tangerang, ID",
  timeZone: "Asia/Jakarta",
  utcOffsetLabel: "GMT +7",
  email,
  website: "https://imron02.github.io",
  yearsOfExperience: "10+ years",
  specializationLabel: "Frontend Development",
  country: "Indonesia",
  currentFocus: "Web & Mobile Apps",
  alignment: "Product Craftsman",
  preferredStack: "React / Next.js",
  workMode: "Remote-first",
  achievements: 12,
  completion: 100,
  tagline:
    "I build fast, accessible product interfaces with React, TypeScript, and a design-system mindset.",
  bio: "Passionate about building modern digital experiences through frontend engineering, creative problem-solving, and continuous learning.",
  aboutIntro:
    "Frontend engineer focused on product craft, design systems, and interfaces that feel effortless.",
  availability: "Open to work",
  session: { index: 1, name: "HOME" },
  companion: {
    name: "RIN",
    role: "SUPPORT UNIT",
    lines: [
      "Let's create something amazing together!",
      "Systems nominal. Ready to go.",
      "Your next quest is waiting.",
      "Press Enter to begin the journey.",
      "Coffee reserves at 82%. All good.",
    ],
  },
  socials: [
    { label: "GitHub", href: "https://github.com/imron02" },
    { label: "LinkedIn", href: "https://id.linkedin.com/in/imron-rosdiana-099a14132" },
    { label: "Email", href: `mailto:${email}` },
  ],
};
