# AGENTS.md

Guide for AI agents on **Imron World** — single-page React portfolio with responsive GSAP motion and a lazy Three.js hero, deployed to GitHub Pages.

## Token budget: read this file, then only the one doc you need

Do **not** read every file in `docs/`. Use routing table below, read matching doc, then open only source files you will edit.

Never read: `dist/`, `node_modules/`, `.astro/`, `.omp/`, `pnpm-lock.yaml`, `skills-lock.json`.

## Project snapshot

- Static portfolio, no backend, no SSR, no database, no auth.
- One Vite + React page: `index.html` → `src/main.tsx` → `src/App.tsx`.
- Six scroll sections: home, about, work, skills, experience, contact.
- Site content lives in `src/data/*`; components import directly.
- GSAP motion hooks live in `src/lib/motion/*`.
- One lazy Three.js canvas in `src/three/HoloCore.ts`; all other depth uses CSS 3D.
- Site art in `public/images/*.webp`; sources in `design/CV-Game-assets/`.
- Placeholder content intentional (`lorem ipsum`, `example.com`, `Lorem Labs`). Do not "fix" unless asked.

## Environment

| Item            | Value                                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Node            | ≥ 22.23.4                                                                                                |
| Package manager | pnpm 12.4.1                                                                                              |
| Style helpers   | `clsx` + `tailwind-merge` + `class-variance-authority`, behind `src/lib/cn.ts` / `src/lib/typography.ts` |
| Module type     | ESM (`"type": "module"`)                                                                                 |
| TypeScript      | strict + `verbatimModuleSyntax`, `jsx: react-jsx`                                                        |
| Output          | Vite static build → `dist/`                                                                              |
| Site / base     | `https://imron02.github.io`, base `/`                                                                    |

## Commands

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm run lint     # ESLint + canonical Tailwind class check
pnpm run lint:fix # ESLint --fix
pnpm format       # Prettier --write
pnpm format:check # Prettier --check
pnpm check        # tsc --noEmit
pnpm build        # static build → dist/
pnpm preview      # serve dist/
```

No test script. **ESLint** owns lint; **Prettier** owns formatting. `pnpm run lint` + `pnpm format:check` + `pnpm check` + `pnpm build` = verification gate. `pnpm run lint` is required because pnpm 12 has a built-in `pnpm lint` command that invokes ESLint.

## Doc routing

| If the task is…                                           | Read                    | Skip                    |
| --------------------------------------------------------- | ----------------------- | ----------------------- |
| Edit copy, projects, skills, experience, links            | `docs/content.md`       | all other docs          |
| Add/modify UI component, CSS, layout, a11y                | `docs/design-system.md` | `docs/world-scene.md`   |
| Shell, sections, islands, motion, responsive choreography | `docs/architecture.md`  | `docs/content.md`       |
| World backdrop, hero art, code rain, WebGL                | `docs/world-scene.md`   | `docs/design-system.md` |
| Build errors, CI, deploy, verification                    | `docs/workflow.md`      | —                       |

## Skills

Project skills in `.agents/skills/` (managed by `skills-lock.json`; do not edit by hand).

| Skill                           | Load when                                       |
| ------------------------------- | ----------------------------------------------- |
| `frontend-ui-engineering`       | Building or reworking UI, layout, accessibility |
| `browser-testing-with-devtools` | Verifying runtime behavior in browser           |
| `code-review-and-quality`       | Reviewing diff before merge                     |
| `code-simplification`           | Refactoring for clarity, no behavior change     |
| `performance-optimization`      | Measured performance work                       |
| `using-agent-skills`            | Unsure which skill applies                      |

Load skill only when trigger matches. Do not preload for token savings.

## OpenCode subagents

Defined in `.opencode/agents/*.md`, project config in `opencode.jsonc`. All subagents inherit the session model.

| Agent           | Use for                                      |
| --------------- | -------------------------------------------- |
| `repo-explorer` | Mapping files/docs before a task — read-only |
| `site-verifier` | Running verification gate in a child session |
| `ui-reviewer`   | Reviewing working-tree diff before merge     |

Commands: `/map <task>`, `/verify`, `/ui-review` — each runs its agent as a background child session.

## Non-negotiable rules

1. **Site content lives in `src/data/*`.** Bios, projects, skills, experience, and social links come from data modules. Fixed UI chrome stays inline by design.
2. **Design tokens only.** Colors, fonts, radii, spacing from `@theme` in `src/styles/global.css`; reference Tailwind token utilities or `var(--color-*)`. No new raw hex in TSX or component CSS. Alpha derivations use `color-mix(in srgb, …)`.
3. **Reuse primitives.** `src/components/ui/*` contains shared controls. Compose classes with `cn(...)`; shared text roles use `text({ role })` from `src/lib/typography.ts`. Never build class names dynamically; complete literal strings only.
4. **React, not Preact.** Default-export function components, `className`, hooks from `react`, icons from `lucide-react`.
5. **One WebGL canvas.** Only `HoloCore` creates WebGL; keep it lazy-loaded and provide CSS fallback. Do not create another canvas or add a second WebGL runtime.
6. **`asset()` for every `public/` asset.** GitHub Pages breaks on root-absolute `/images/...` paths.
7. **Respect `prefers-reduced-motion`.** Remove reveal pre-states, skip loops/pins/tilt/magnetic, render static HoloCore; new CSS motion uses `motion-safe:`.
8. **HoloCore constraints.** Lazy load near viewport; DPR ≤1.25/1.5/1.75 and particles ≤900/1800/3200 at mobile/tablet/desktop; pause offscreen/hidden; dispose renderer/materials/geometries; keep fallback.
9. **Do not add dependencies or binary assets without explicit approval.**
10. **Touch only what the task needs.** No drive-by refactors or placeholder cleanup.
11. **Never edit generated or vendored paths:** `dist/`, `.astro/`, `node_modules/`, `.omp/`, `pnpm-lock.yaml` by hand.
12. **`pnpm-workspace.yaml` is a pin allowlist, not workspace config.** Do not restructure it.
13. **Canonical Tailwind classes.** Use scale/token utility when exact match exists; use arbitrary values only when no canonical utility exists. `pnpm run lint` enforces.

## Definition of done

- `pnpm run lint` passes, no errors or warnings.
- `pnpm format:check` passes.
- `pnpm check` passes, no errors.
- `pnpm build` passes.
- UI change verified in browser at desktop and mobile/tablet, or explicitly marked unverified.
- New site content added to `src/data/*`, not inline.
- Changed a convention: update exactly one matching file in `docs/` in same change.
