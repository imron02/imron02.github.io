# Content

> Read when: editing copy, links, projects, skills, experience entries. Usually only doc you need.

## Where content lives

| File                     | Export                                                                                                                                  | Feeds                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `src/data/profile.ts`    | `profile`, `Profile`, `SocialLink`                                                                                                      | Home, About, Contact sections, header, footer              |
| `src/data/contact.ts`    | `contactChannels`, `contactCopy`, `ContactChannel`, `ContactChannelId`, `ContactChannelLink`                                            | Contact section terminal and channel cards                 |
| `src/data/projects.ts`   | `projects`, `Project`                                                                                                                   | Home featured rail, Work section, experience summary links |
| `src/data/skills.ts`     | `skillCategories`, `skillArtifacts`, `skillProfile`, `researchThreads`, `scoutingTags`, `scanEntries`, `SkillCategory`, `SkillArtifact` | Skills section categories, meters, tools, and research log |
| `src/data/experience.ts` | `experience`, `ExperienceItem`                                                                                                          | Home stats, About career preview, Experience section       |
| `src/data/attributes.ts` | `attributes`, `attributeScale`, `Attribute`, `AttributeTier`, `AttributeTone`                                                           | About section attributes                                   |
| `src/data/tech.ts`       | `techInventory`, `techGroups`, `equippedTech`, `TechItem`, `TechGroup`                                                                  | About toolkit and Home marquee                             |

Components import directly. Change value, UI follows — no CMS, no fetch, no build-time content collection.

`public/cv/imron-rosdiana-cv.pdf` is generated from these modules by `pnpm cv`. Do not edit the PDF by hand; regenerate it after changing profile, experience, project, or skill content.

## `profile`

```ts
interface Profile {
  name: string;
  title: string;
  level: number;
  rank: string;
  reel: { title: string; durationLabel: string; src: string; poster: string };
  locationShort: string;
  timeZone: string;
  utcOffsetLabel: string;
  email: string;
  yearsOfExperience: string;
  tagline: string;
  specializationLabel: string; // short form used by the character sheet row
  country: string; // location row in the character sheet
  currentFocus: string;
  alignment: string;
  preferredStack: string;
  workMode: string;
  achievements: number;
  completion: number; // profile completion segments + trophy count
  bio: string;
  aboutIntro: string;
  availability: string;
  session: { index: number; name: string };
  companion: { name: string; role: string; lines: string[] };
  socials: SocialLink[]; // SocialLink = { label, href }
}
```

- `level` is RPG badge number; `rank` is letter grade (`A`) beside it.
- `specializationLabel`, `country`, `currentFocus`, `alignment`, `preferredStack`, `workMode`, `achievements` and `completion` supply profile and About section details.
- `aboutIntro` is the About section summary; `tagline` is the hero line, so the two stay distinct.
- `session`, `companion`, and location metadata remain profile data; current React sections use only the fields they render.
- `locationShort` is the concise location label; `utcOffsetLabel` is display text and `timeZone` is the IANA zone for `Intl.DateTimeFormat`.
- `reel` points at the portrait showreel; paths are **relative to `public/`**, no leading slash (`videos/beyond-the-code-720.mp4`, `images/about-reel-poster.webp`). `AboutReel` prepends `BASE_URL`.
- Contact channel links derive from `profile.email` and `profile.socials`; keep `email` authoritative and omit unavailable social links rather than rendering dead links.
- `index.html` owns the document title and description metadata.

## `projects`

```ts
interface Project {
  id: string; // "q001" — archive code is the numeric part ("001")
  title: string;
  category: "Web Application" | "Mobile" | "Creative"; // category grouping
  description: string; // card copy
  thumbnail: string; // path relative to public/
  technologies: string[];
  techIcons: ProjectTechIcon[]; // card glyph strip (<=4, decorative; not 1:1 with technologies)
  sector: string; // card category line, "MOBILE / COMMERCE"
  filters: ("web" | "mobile" | "fullstack" | "labs")[]; // archive filter buckets
  status: "completed" | "ongoing";
  difficulty: "normal" | "advanced" | "expert";
  demoUrl?: string; // omit to hide the demo button
  featured: boolean; // true → appears in the Home featured rail
  summary?: string; // long detail description; falls back to description
  subtitle?: string; // detail subtitle; falls back to sector
  role?: string;
  platform?: string;
  completedAt?: string;
  contributions?: string[];
}
```

- `id` must be unique; project rows and deep links resolve by id.
- `featured: true` includes a project in the Home featured rail.
- Nineteen entries (`q001`–`q019`) use `images/quest-NN.webp` thumbnails; `q019` (StoresHub) reuses `images/quest-03.webp`. Work section filters derive from `filters` and keep project deep links stable.
- `status`, `difficulty`, `technologies`, `summary`, and `contributions` supply the Work rows and project summary. `detailPlatform()` returns `platform`, else `Android · iOS` for mobile projects, else `Web`.

### Project thumbnail art direction

All 18 thumbnails were generated locally with Z-Image Turbo through `mflux`; no stock or remote image is used. `q019` reuses `quest-03` rather than adding new art. The shared look is a wide cinematic 3D product illustration on a near-black field, lit with magenta, cyan, and violet neon rim light, with holographic UI panels, a faint grid/scanline texture, and a clean centred composition. Each prompt uses the same style suffix after a card-specific subject.

Subject mapping:

| File       | Project           | Subject prompt                                                                                                                |
| ---------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `quest-01` | ALFAMIND          | Mobile commerce storefront; smartphone over a neon product grid with shopping cards and sales dashboards                      |
| `quest-02` | COROM             | Music-tech community platform; glowing audio waveforms and artist profile cards orbiting a holographic stage                  |
| `quest-03` | MYINOUT PORTAL    | Collaborative finance platform; holographic dashboard with personal, family, and business account nodes plus an assistant orb |
| `quest-04` | TALENTDNA         | AI talent discovery; luminous human silhouette made of network particles with three orbiting nodes and a DNA helix            |
| `quest-05` | AI EXPERIMENTS    | Experimental AI lab; neural-network brain orb with agent nodes, retrieval graphs, and terminal panels                         |
| `quest-06` | ANANTA VILLA      | Bali villa; floating architectural model with tropical palms, an infinity pool, and neon-lit terraces                         |
| `quest-07` | SUBWAY LOYALTY    | Loyalty and rewards; floating coupon cards, reward tokens, and a phone with a stamp-collection grid                           |
| `quest-08` | YUMMYSHOP         | Food commerce; phone with a food-order interface, delivery scooter, and floating meal cards                                   |
| `quest-09` | VELOsofi          | Lifestyle rewards; mission map, points meter, and voucher cards around a floating phone                                       |
| `quest-10` | MUSIKBAGUS        | Music discovery; vinyl-like holographic rings, waveform bars, and artist cards                                                |
| `quest-11` | ROOMME MOBILE     | Proptech discovery; phone showing room listings, map pins, and a small boarding-house model                                   |
| `quest-12` | BOOSTPENJUAL      | Merchant loyalty; storefront counter, digital promotion cards, and a phone with a rewards dashboard                           |
| `quest-13` | BOOSTPLAY         | Shopping gamification; arcade controller, spinning reward wheel, coupons, and game tokens                                     |
| `quest-14` | BOOSTPRENEUR      | Field-agent app; map route, merchant checkpoints, clipboard, and validated storefront nodes                                   |
| `quest-15` | IDTALENT          | HR-tech platform; career ladder, profile cards, search nodes, and an award badge                                              |
| `quest-16` | FLUTTER ASIA      | Social discovery; nearby profile orbits, map pins, and connection threads                                                     |
| `quest-17` | SUNFISHGO ONBOARD | Enterprise onboarding; welcome portal, checklist panels, calendar, and employee badge                                         |
| `quest-18` | SUNFISH GO        | Employee self-service; phone with attendance, leave, and claims cards, plus a clock and calendar                              |

Exact invocation (repeat per card, replacing the subject, seed, and filename):

```sh
mflux-generate-z-image-turbo \
  --model z-image-turbo -q 4 \
  --mlx-cache-limit-gb 12 \
  --steps 4 --width 640 --height 256 --seed 101 \
  --prompt "<subject>, Wide cinematic 3D product illustration, dark near-black background, magenta cyan and violet neon rim light, holographic UI panels, subtle grid and scanlines, clean composition, no text, no logos, no watermark, no recognizable faces" \
  --output quest-01.png
```

Seeds run `101`–`118` in file order. The 2.5:1 PNG is upscaled to `1280×512` with `sips -z 512 1280`, then encoded with `cwebp -q 82 -m 6 -sharp_yuv -mt`; keep the output under the ~80 KB target and leave the existing filenames in place. If a PNG already exists, mflux writes a suffixed file such as `quest-01_1.png`; convert the newest file for that card.

## `skills`

```ts
type SkillClassId = "frontend" | "mobile" | "backend" | "database" | "tools" | "exploration";
type ArtifactTier = "signature" | "primary" | "support" | "scout";
interface SkillArtifact {
  id: string;
  name: string;
  code: string;
  tier: ArtifactTier;
  inActiveUse: boolean; // counts toward the category's active-use meter
  logo?: string; // file stem in public/images/tech
  icon?: ArtifactIcon; // lucide fallback when no logo
  description: string;
  since?: string;
  stack?: string;
  synergy?: string[];
  signature?: boolean; // React only
}
interface SkillCategory {
  id: SkillClassId;
  index: string;
  title: string;
  tabLabel: string;
  mobileLabel: string;
  rank: string;
  tone: "gold" | "secondary" | "pink" | "success" | "scout";
  description: string;
  artifacts: SkillArtifact[];
}
```

- Six categories in array order (`frontend`, `mobile`, `backend`, `database`, `tools`, `exploration`), 35 tools total, `skillArtifacts` flattened from them. Category tabs, mobile chips, the skills register and every count derive from these arrays — never store a duplicate total.
- `inActiveUse` seeds tool status; the two exploration scouts (RAG and vector search) start out of active use, while the other exploration tools count as active.
- Logos resolve as `images/tech/<stem>.png`; `icon` provides a lucide fallback when no logo exists.
- Project counts derive from `projects[].technologies` via `questsUsing(name)` (case-sensitive, `includes`).
- `skillProfile.intro` supplies the section summary with `{tools}` and `{active}` placeholders; `researchThreads` and `scanEntries` supply the research log entries.
- Presentation classes stay in section components, not `src/data/skills.ts`.

## `experience`

```ts
interface ExperienceItem {
  start: string; // "2022" or "APR 2026"
  end: string; // "2024", "AUG 2026" or "PRESENT"
  role: string;
  company: string;
  technologies: string[]; // rendered as badges / joined stack line
  active?: boolean; // newest-first entry: active role status
  parallel?: boolean; // parallel contract: out of COMPANIES count and progression rail
  projectId?: string; // projects.ts id whose project this role shipped (summary link)
  summary?: string; // card + current-role summary description
  achievements?: string[]; // current-role responsibilities block
}
```

Newest first. Key on `company` + `start`. The Experience section renders roles, timeline, the current-role summary, and progression from this array; `summary`, `achievements`, and `projectId` are optional data, not content to invent. Home and About sections may render a short career preview from the same source.

## `attributes` and `tech`

```ts
type AttributeTier = "SPECIALIZATION" | "STRONG" | "EXPERIENCED" | "EXPLORING";
interface Attribute {
  name: string;
  icon: AttributeIcon;
  tier: AttributeTier;
  tone: AttributeTone;
  level: number;
} // level of attributeScale (5)
interface TechItem {
  label: string;
  icon: TechIcon;
  group: TechGroup;
  equipped?: boolean;
}
```

About renders attributes and the technology toolkit from these arrays. Keep `techGroups` and artifact metadata as data; component styling stays in React section files.

## Editing rules

1. **Site content belongs in `src/data/`.** Bios, projects, skills, experience, social links are data. Fixed UI chrome stays inline in its component.
2. **Assets:** place files in `public/images/`, reference without leading slash; components use `asset()` from `src/lib/asset.ts`, which applies `import.meta.env.BASE_URL`. Forgetting breaks GitHub Pages build.
3. **Placeholders are intentional.** `hello@example.com`, `example.com/quests/...`, demo URLs, `Lorem Labs` are scaffolding. Replace only when asked — do not "improve" copy as side effect. Home tagline, bio, project descriptions already carry real copy from design archive; keep in `src/data/`.
4. **Types are the contract.** Add a field, update `interface` in same file; `pnpm check` catches consumers.
5. **No markdown/HTML in data strings.** Plain text only; rendering escapes it.
6. **Keep links real.** `https://github.com/imron02` and LinkedIn URL are two non-placeholder socials.

## Composition note

Sections read declarative data and own their presentation. Do not move layout or class strings into `src/data/`.
