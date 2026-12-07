# Workflow

> Read when: verifying a change, debugging the build, or dealing with CI/deploy.

## Commands

```sh
pnpm install
pnpm dev          # vite dev, http://localhost:4321, HMR
pnpm run lint     # ESLint + canonical Tailwind class check
pnpm run lint:fix # ESLint --fix
pnpm fix:tailwind # rewrite Tailwind classes to canonical form (CLI twin of IntelliSense)
pnpm format       # Prettier --write
pnpm format:check # Prettier --check
pnpm check        # tsc --noEmit — type + JSX diagnostics
pnpm build        # vite build → dist/ (hashed assets, single index.html)
pnpm preview      # serve the built dist/ on 4321
pnpm cv           # regenerate public/cv/imron-rosdiana-cv.pdf from src/data
```

ESLint checks TypeScript/React source, Vite config, and project scripts with a zero-warning limit. Prettier formats source and docs using 2-space indentation, double quotes, semicolons, and a 100-column print width. No test runner. Verification gate: `pnpm run lint` + `pnpm format:check` + `pnpm check` + `pnpm build`.

Use `pnpm run lint`; pnpm 12 has a built-in `pnpm lint` command that invokes ESLint directly without the Tailwind canonical check.

Tailwind classes are checked by `scripts/tailwind-canonical.mjs`, which calls Tailwind's `canonicalizeCandidates` API; `pnpm fix:tailwind` rewrites findings.

**No** conventional `pnpm test`; "tests pass" is meaningless here. Say what you actually ran.

`pnpm cv` builds the PDF from `src/data/*` with locally installed Chrome/Chromium and writes `public/cv/imron-rosdiana-cv.pdf`. Set `CHROME_PATH` if Chrome is not in a standard location. Re-run it after changing profile, experience, project, or skill data.

## What `tsc --noEmit` catches

- TypeScript errors under strict + `verbatimModuleSyntax` (type-only imports must use `import type`).
- JSX prop and element mismatches across the React tree.
- `import.meta.env` usage without `vite/client` types.
- ESLint catches unused variables/imports in the active React/TypeScript source.

`verbatimModuleSyntax` means: `import type { X }` for types, plain `import` for values. Mixing these up is the most common check failure in this repo.

## Build

`vite build` emits a static site to `dist/`: one `index.html` plus hashed JS/CSS and font files. Tailwind v4 compiles through `@tailwindcss/vite`, not PostCSS. There is no SSR, no server runtime, and no client router.

`dist/` is generated. Never edit it; gitignored.

## CI / deploy

`.github/workflows/deploy.yml`:

- Trigger: push to `main`, or manual `workflow_dispatch`.
- Build job: `actions/checkout@v7` → `pnpm/action-setup@v4` → `actions/setup-node@v4` (Node 22, pnpm cache) → `pnpm install --frozen-lockfile` → `pnpm build` → `actions/configure-pages@v5` → `actions/upload-pages-artifact@v3` with `path: dist`.
- Deploy job: `actions/deploy-pages@v5` in the `github-pages` environment.
- Permissions: `contents: read`, `pages: write`, `id-token: write`.

Repository prerequisite: **Settings → Pages → Source: GitHub Actions**. Deploy fails at the artifact step? Check that setting first.

The workflow does **not** run `pnpm check`. Run it locally before pushing — type errors ship silently otherwise.

## Common failure modes

| Symptom                                                             | Cause                                       | Fix                                                                                                 |
| ------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Image/icon 404 on Pages, works locally                              | Absolute `/images/...` path                 | Use `asset("images/...")` from `src/lib/asset.ts`                                                   |
| `tsc` — "X is a type and must be imported using a type-only import" | `verbatimModuleSyntax`                      | `import type { X }`                                                                                 |
| Build ok, blank page                                                | runtime error before render                 | Check the browser console; the root mount throws if `#root` is missing                              |
| Fonts render as system fallback                                     | font package import dropped from `main.tsx` | Keep `@fontsource-variable/inter` + `orbitron` imports there                                        |
| Tailwind class missing                                              | utility written outside the scanner range   | Utilities live in `src/**` components; shared helpers are `src/lib/cn.ts` + `src/lib/typography.ts` |
| Feature works locally, fails in CI                                  | Node/pnpm drift                             | `engines.node >= 22.23.4`, `packageManager: pnpm@12.4.1`                                            |
| Lockfile conflict / install surprise                                | `pnpm-workspace.yaml` touched               | It is a `minimumReleaseAgeExclude` allowlist, not a workspace definition — revert                   |

## Browser verification

Use `pnpm dev`, open `http://localhost:4321`. Check:

1. Boot overlay appears once per session, then clears to the hero.
2. Header anchors jump to each section below the sticky header.
3. Mobile menu opens, closes on link/Escape/outside click, returns focus to its trigger.
4. Scroll reveals, counters, scramble, parallax, and the featured rail behave at 1440, 1024, 768, and 390.
5. No horizontal scroll at 390; reduced motion shows every section complete and static.
6. Console free of errors/warnings.

chrome-devtools MCP available? Load `.agents/skills/browser-testing-with-devtools` and drive checks with real DOM/console/network data.

## Definition of done (repeat)

1. `pnpm run lint` clean.
2. `pnpm run format:check` clean.
3. `pnpm check` clean.
4. `pnpm build` succeeds.
5. UI verified in browser at desktop and mobile widths, or explicitly noted as unverified.
6. Content changes landed in `src/data/*`.
7. No new dependencies beyond the approved set, no new binary assets, no edits inside `dist/`, `node_modules/`, `.omp/`.
8. Convention changed? Matching `docs/` file updated.
