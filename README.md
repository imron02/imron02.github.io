# Imron World — Neon Cyberpunk Portfolio

Personal portfolio for [imron02.github.io](https://imron02.github.io), built as a single-page interactive experience with responsive GSAP motion and a lazy 3D hero.

## Stack

- Vite + React 19 + TypeScript (strict)
- GSAP 3.15 for scroll, reveal, pointer, and text motion
- Three.js for one lazy-loaded WebGL hero; CSS 3D for other depth
- Tailwind CSS v4 with design tokens in `src/styles/global.css`
- ESLint for linting, Prettier for formatting
- Lucide React icons
- GitHub Pages deployment

Requires **Node ≥ 22.23.4** and **pnpm 12.4.1**.

## Commands

```sh
pnpm install
pnpm dev           # http://localhost:4321
pnpm run lint      # ESLint + canonical Tailwind class check
pnpm run lint:fix  # ESLint --fix
pnpm format        # Prettier (write)
pnpm format:check  # Prettier (check only)
pnpm check         # tsc --noEmit
pnpm build         # static build → dist/
pnpm preview       # preview production build
```

No test runner is configured. Run lint, format check, type check, build, and browser checks for the verification gate.

## Structure

```text
index.html                 Vite HTML entry and pre-paint motion flag
src/main.tsx               React root and global imports
src/App.tsx                Single-page shell and six sections
src/sections/              Home, About, Work, Skills, Experience, Contact
src/components/cyber/      Backdrop, boot overlay, code rain, motion chrome
src/components/site/       Header and footer
src/components/ui/         Shared React UI primitives
src/components/three/      Lazy Three.js canvas wrapper and CSS fallback
src/three/                  Three.js scene, shaders, and land masks
src/lib/motion/             GSAP motion engine and breakpoint config
src/data/                   Typed portfolio content
src/styles/global.css       Tailwind entry, tokens, utilities, keyframes
public/images/              Existing portfolio artwork
```

## Editing content

All portfolio content lives in `src/data/*`: `profile.ts`, `contact.ts`, `projects.ts`, `skills.ts`, `experience.ts`, `attributes.ts`, and `tech.ts`. Components import the data directly. Placeholder URLs and names remain intentional; change them only when requested.

## Motion and 3D

Six anchors share one page: `#home`, `#about`, `#work`, `#skills`, `#experience`, and `#contact`. Responsive GSAP choreography uses mobile `<768`, tablet `768–1023`, and desktop `≥1024` breakpoints. Reduced motion removes reveal pre-states and disables loops and pointer effects. One lazy WebGL canvas renders the HoloCore; CSS fallback remains available when WebGL fails. See [`docs/architecture.md`](./docs/architecture.md) and [`docs/world-scene.md`](./docs/world-scene.md).

## Deploy

Push to `main` or run the workflow manually. GitHub Actions installs with pnpm, builds `dist/`, uploads the Pages artifact, and deploys it. Repository setting: **Settings → Pages → Source: GitHub Actions**.

## For AI agents

Start at [`AGENTS.md`](./AGENTS.md). It routes each task to the relevant doc in [`docs/`](./docs).
