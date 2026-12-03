# Content

> Read when: editing copy, links, projects, skills, experience entries. Usually only doc you need.

## Where content lives

| File                     | Export                                                                                                                                               | Feeds                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `src/data/profile.ts`    | `profile`, `Profile`, `SocialLink`                                                                                                                   | Home, About, Contact sections, header, footer                  |
| `src/data/contact.ts`    | `contactChannels`, `contactCopy`, `ContactChannel`, `ContactChannelId`, `ContactChannelLink`                                                         | Contact section terminal and channel cards                     |
| `src/data/projects.ts`   | `projects`, `Project`                                                                                                                                | Home featured rail, Work section, experience dossier links     |
| `src/data/skills.ts`     | `skillCategories`, `skillArtifacts`, `skillProfile`, `researchThreads`, `scoutingTags`, `scanEntries`, `skillTree`, `SkillCategory`, `SkillArtifact` | Skills section categories, meters, artifacts, and research log |
| `src/data/experience.ts` | `experience`, `ExperienceItem`                                                                                                                       | Home stats, About career preview, Experience section           |
| `src/data/attributes.ts` | `attributes`, `attributeScale`, `Attribute`, `AttributeTier`, `AttributeTone`                                                                        | About section attributes                                       |
| `src/data/tech.ts`       | `techInventory`, `techGroups`, `equippedTech`, `TechItem`, `TechGroup`                                                                               | About toolkit and Home marquee                                 |

Components import directly. Change value, UI follows — no CMS, no fetch, no build-time content collection.

## `profile`

```ts
interface Profile {
  name: string;
  title: string;
  level: number;
  rank: string;
  xp: { current: number; goal: number };
  avatar: string;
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
  availability: string;
  chapter: { index: number; title: string; objectivesDone: number; objectivesTotal: number };
  session: { index: number; name: string };
  companion: { name: string; role: string; lines: string[] };
  socials: SocialLink[]; // SocialLink = { label, href }
}
```

- `level` is RPG badge number; `rank` is letter grade (`A`) beside it.
- `specializationLabel`, `country`, `currentFocus`, `alignment`, `preferredStack`, `workMode`, `achievements` and `completion` supply profile and About section details.
- `xp` is source of truth for XP bar. `xpPercent` and `xpRemaining` are derived exports in same module — never store percentage.
- `chapter`, `session`, `companion`, and location metadata remain profile data; current React sections use only the fields they render.
- `locationShort` is the concise location label; `utcOffsetLabel` is display text and `timeZone` is the IANA zone for `Intl.DateTimeFormat`.
- `avatar` is path **relative to `public/`**, no leading slash (`images/avatar.webp`). Components prepend `BASE_URL`.
- Contact channel links derive from `profile.email` and `profile.socials`; keep `email` authoritative and omit unavailable social links rather than rendering dead links.
- `index.html` owns the document title and description metadata.

## `projects`

```ts
interface Project {
  id: string; // "q001" — archive code is the numeric part ("001")
  title: string;
  category: "Web Application" | "Mobile" | "Creative"; // category grouping
  description: string; // card copy on the quest card
  thumbnail: string; // path relative to public/
  technologies: string[];
  techIcons: ProjectTechIcon[]; // card glyph strip (<=4, decorative; not 1:1 with technologies)
  sector: string; // card category line, "MOBILE / COMMERCE"
  filters: ("web" | "mobile" | "fullstack" | "labs")[]; // archive filter buckets
  status: "completed" | "ongoing";
  difficulty: "normal" | "advanced" | "expert";
  demoUrl?: string; // omit to hide the demo button
  featured: boolean; // true → appears on the QuestBoard
  tier?: "recommended" | "future"; // HUD board chip, via tierMeta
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
- Eighteen entries (`q001`–`q018`) use `images/quest-NN.webp` thumbnails. Work section filters derive from `filters` and keep project deep links stable.
- `status`, `difficulty`, `technologies`, `summary`, and `contributions` supply the Work rows and dossier. `detailPlatform()` returns `platform`, else `Android · iOS` for mobile quests, else `Web`.
- `tier` is legacy content metadata; omit for projects that do not need a tier label.

## `skills`

```ts
type SkillClassId = "frontend" | "mobile" | "backend" | "database" | "tools" | "exploration";
type ArtifactTier = "signature" | "primary" | "support" | "scout";
interface SkillArtifact {
  id: string;
  name: string;
  code: string;
  tier: ArtifactTier;
  baseStatus: "equipped" | "scout";
  equippedByDefault: boolean;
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

- Six categories in array order (`frontend`, `mobile`, `backend`, `database`, `tools`, `exploration`), 35 artifacts total, `skillArtifacts` flattened from them. Category tabs, mobile chips, the arsenal register and every count derive from these arrays — never store a duplicate total.
- `equippedByDefault` seeds artifact status; exploration artifacts use `baseStatus: "scout"` and start unequipped.
- Logos resolve as `images/tech/<stem>.png`; `icon` provides a lucide fallback when no logo exists.
- Project counts derive from `projects[].technologies` via `questsUsing(name)` (case-sensitive, `includes`).
- `skillProfile`, `researchThreads`, `scanEntries`, and `skillTree` supply profile metrics, research log entries, and skill connections.
- Presentation classes stay in section components, not `src/data/skills.ts`.

## `experience`

```ts
interface ExperienceItem {
  start: string; // "2022" or "APR 2026"
  end: string; // "2024", "AUG 2026" or "PRESENT"
  role: string;
  company: string;
  technologies: string[]; // rendered as badges / joined stack line
  active?: boolean; // newest-first entry: ACTIVE QUEST status
  parallel?: boolean; // PARALLEL CONTRACT: out of COMPANIES count and progression rail
  projectId?: string; // projects.ts id whose quest this role shipped (dossier link)
  summary?: string; // card + dossier description
  achievements?: string[]; // dossier CORE RESPONSIBILITIES block
}
```

Newest first. Key on `company` + `start`. The Experience section renders roles, timeline, dossier, and progression from this array; `summary`, `achievements`, and `projectId` are optional data, not content to invent. Home and About sections may render a short career preview from the same source.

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
