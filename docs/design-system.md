# Design system

> Read when: adding/changing UI, writing utilities, checking accessibility.

## One stylesheet

| File                    | Scope                                                                                                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/styles/global.css` | Tailwind import, six `@custom-variant` breakpoints, `@theme` tokens (incl. `--animate-*` keys + keyframes), texture utilities (`cyber-grid`, `cyber-scanlines`, `cyber-noise`), base resets, pre-paint reveal states, reduced-motion neutralizer |

Only project stylesheet; font packages are imported in `src/main.tsx` (Inter Variable + Orbitron Variable). Every component is styled with Tailwind utilities in the `.tsx` file that renders it. Shared class data lives in two helpers:

- **`cn(...)`** (`src/lib/cn.ts`) = `twMerge(clsx(...))`. Conflicting utilities in the same class group collapse, **last argument wins**. Caller's `className` / `bodyClassName` is always the last `cn` argument. Tuned so `font-size` does not resolve against `leading`, and every project animation merges as one group.
- **`cva(...)`** (`class-variance-authority`) — variants as data: `ui/` primitives plus `CyberPanel` and `GlitchText` recipes. cva only concatenates; wrap it in `cn(...)` only when another source must merge over it.

Hard rules:

- Trailing `!` only to beat an **ancestor** rule or `@layer base`. None today.
- Never build class names dynamically. Every class string is a complete literal in source; cva variant maps are the only indirection.
- Gradients are background **images**: `bg-[linear-gradient(...)]` / `bg-[radial-gradient(...)]`, never the `[background:…]` arbitrary property.
- Always spell transitions in full: `transition-[background-color,color] duration-150 ease-out`.
- Underscores inside arbitrary values become spaces: `bg-[color-mix(in_srgb,var(--color-primary)_30%,transparent)]`.
- Canonical classes first: when the scale class or `@theme` token is numerically identical, use the utility — `py-[6px]`→`py-1.5`, `p-[13px]`→`p-3.25`, `rounded-[var(--radius-m)]`→`rounded-m`, `opacity-[0.85]`→`opacity-85`, `z-[100]`→`z-100`, `aspect-[16/9]`→`aspect-video`. `pnpm run lint` enforces canonical classes through `scripts/tailwind-canonical.mjs`.
- Keep arbitrary values only where no exact class exists: fluid `clamp()`/`env()` lengths, sub-pixel font sizes and tracking, `color-mix(in srgb, …)` alpha derivations, gradients, shadows, `flex-[…]`/`grid-cols-[…]` templates.

## Tokens (`@theme` in `global.css`)

All CSS custom properties under `:root` via `@theme`. Palette lock: **IMRON // NEON GRID**.

**Surfaces:** `--color-bg` `#05060b`, `--color-surface` `#0a0d18`, `--color-surface-elevated` `#101527`, `--color-surface-overlay` `#141a2e`, `--color-surface-hover` `#1a2138`

**Neon brand:** `--color-primary` `#ff2e93`, `--color-primary-hover` `#ff5cae`, `--color-primary-dark`, `--color-primary-deep`, `--color-secondary` `#22d3ee`, `--color-secondary-soft`, `--color-accent-violet` `#8b5cf6`, `--color-accent-pink`, `--color-accent-gold`, `--color-accent-lilac`, `--color-accent-ice`, `--color-accent-orchid`

**Explicit neon roles:** `--color-neon-primary`, `--color-neon-secondary`, `--color-neon-violet`, plus `--color-glow-neon-primary/secondary/violet` for glows and shadows.

**Text:** `--color-text-primary` `#e8ecff`, `-secondary` `#a8b2d1`, `-muted` `#6f7a99`, `-disabled` `#4a5372`; legacy HUD aliases `-faint`, `-dim`, `-ghost` map to the same readability tiers.

**Lines & status:** `--color-border` `#1d2440`, `--color-border-subtle` `#141a2e`, `--color-success` `#34d399`, `--color-warning`, `--color-danger` `#fb7185`, `--color-info`

**Tints:** `--color-tint-ghost`, `-glass`, `-glass-border`, `-divider`, `-highlight`, `-primary`, `-secondary`, `-danger`, `-gold`, `-success`

**Effects:** `--color-focus-ring` (magenta alpha), `--color-glow-primary`, `--color-shadow-panel`, `-modal`, `-inset`, `-inset-strong`

**HUD surface aliases:** `--color-void`, `--color-hud-panel`, `-strong`, `-soft`, `-menu`, `-quiet`, `--color-hud-chip`, `-card`, `-card-solid`, `-board`, `-tile`, `-bar`, `-track` — retained for the `Panel` shell and any HUD-flavoured surface.

**CTA:** `--color-cta-start/mid/deep/end`, `--color-cta-stroke`

**Type:** `--font-display` + `--font-hud` = Orbitron Variable, `--font-body` = Inter Variable, `--font-mono` = system monospace stack. Loaded via `@fontsource-variable/*` in `src/main.tsx`.

**Texture controls:** `--grid-size` 40px, `--grid-opacity`, `--scanline-gap` 3px, `--scanline-opacity`, `--noise-opacity`.

**Radii:** `--radius-xs` 2px, `--radius-cta` 3px, `--radius-s` 4px, `-m` 8px, `-l` 12px, `-xl` 16px, `-pill` 999px.

**Space:** `--space-4` … `--space-96` (4/8/12/16/24/32/48/64/80/96).

Never introduce a raw colour literal in TSX or CSS. Whole-token values use generated utilities (`text-text-muted`, `bg-surface`, `border-border-subtle`); alpha derivations keep `color-mix(…)`: `bg-[color-mix(…)]`, `text-[color-mix(…)]`, `border-[color-mix(…)]`.

## Typography (`src/lib/typography.ts`)

`text({ role })` cva. Roles: `heading-2` (28px display) · `heading-3` (22px) · `body-sm` (14px) · `caption` (12px) · `hud-label` (9px Orbitron, uppercase, 0.18em, muted) · `hud-micro` (8px). Every role bundles `m-0`, family, line-height, tracking where relevant, colour. HUD voice = uppercase Orbitron with wide tracking; body copy Inter; mono readouts use `font-mono`.

`cn` does not resolve font-size against line-height, so callers can resize a role without losing leading: `cn(text({ role: "hud-label" }), "text-[8px]")`.

## Layout helpers

Inline recipes — no classes:

- stack `grid gap-[0.9rem]` · tight stack `grid gap-2`
- chip list `flex flex-wrap gap-1.5 list-none m-0 p-0`
- info rows `flex items-center justify-between gap-4 py-1.5 border-t border-border-subtle first:border-t-0`
- block button `w-full justify-between`
- HUD section shell: `rounded-m border border-border bg-surface/70 p-4 sm:p-5`

## Primitives

`src/components/ui/*` are React components with typed props, `className` instead of `class`, and unchanged cva recipes. Compose them with `cn(...)`; never re-implement a variant inline.

| Component     | Props                                                                                                                   | Notes                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `Button`      | `variant` `primary\|secondary\|ghost\|danger\|disabled`, `icon`, `trailingIcon`, `href`, `external`, `disabled`, `type` | Renders `<a>` when `href` is set; `external` adds `target="_blank" rel="noreferrer"`. |
| `IconButton`  | `label` (required), `icon`, `tone`, `size`                                                                              | Always sets `aria-label` + `title`. Icon-only buttons must use this.                  |
| `Panel`       | `variant` `hud\|glass\|floating\|modal`, `accent`, `as`, `bodyClassName`, `spine`, `spineClassName`                     | Generic shell. Marketing sections use `CyberPanel`.                                   |
| `Badge`       | `tone` `gold\|primary\|secondary\|muted\|success\|danger\|info`                                                         | Non-interactive chip.                                                                 |
| `ProgressBar` | `value` 0–100, `label`, `tone`                                                                                          | Clamps internally, exposes `role="progressbar"`.                                      |
| `StatTile`    | `label`, `value`, `sub`, `subTone`                                                                                      | Static metric block.                                                                  |

## Cyber components (`src/components/cyber/`)

| Component        | Contract                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Backdrop`       | Fixed ambient layer: grid, scanlines, noise, radial aurora, vignette, one scan sweep. Mounted once in `App`, `aria-hidden`, `pointer-events-none`, z-0 behind `main`.                       |
| `CodeRain`       | Canvas code-rain for the home hero only. DPR ≤ 1.5, ≤ 90 columns, paused offscreen/hidden, not mounted under reduce, full rAF/listener cleanup. `aria-hidden`.                              |
| `BootOverlay`    | 1.2 s boot sequence. Session-scoped via `sessionStorage` key `imron:boot`, skipped under reduce, dismissed by key/pointer/wheel/touch, `role="status"` progress line, no focusable targets. |
| `GlitchText`     | One real text node plus two `aria-hidden` glitch layers. `as` picks the semantic tag; `split` marks the real span for the home `SplitText` treatment.                                       |
| `CyberPanel`     | `variant` `plain\|framed\|holo`, optional `title` + `meta` HUD header, bracket corners, neon spine, `tilt` opt-in (`card` ≤ 10°, `panel` ≤ 6°). Built with cva + `cn`.                      |
| `Reticle`        | Pointer-fine cursor ring driven by `quickTo`. Hidden on touch/reduce, `aria-hidden`, `pointer-events-none`; native cursor stays visible.                                                    |
| `Marquee`        | Duplicated track with the second copy `aria-hidden`; `motion-safe:animate-marquee`, pauses on hover/focus-within, no overflow.                                                              |
| `ScrollProgress` | Fixed neon bar (`data-progress`) driven by the scroll engine. `aria-hidden`.                                                                                                                |

## Accessibility baseline

- Exactly one `<h1>` on the page (the hero). Section headings use `<h2>`; nested group titles `<h3>`.
- Every icon-only control has an accessible name (`IconButton`'s `label`).
- Decorative images use `alt=""`; the backdrop, code rain, reticle, progress bar and glitch duplicates are `aria-hidden`.
- Boot state uses `role="status"` + `aria-live="polite"` for its progress line and never traps focus.
- Focus: global `:focus-visible` gives a 3px `--color-focus-ring` outline; components may narrow to 2px. Never remove the outline.
- Interactive targets are real `<button type="button">` or `<a>`. Do not attach `onClick` to `div`s.
- Neon accents are for large text/UI; body copy uses `text-text-primary` / `-secondary` / `-muted` (all AA on `--color-bg`).
- State communicated visually must also be duplicated semantically — `aria-current`, `aria-valuenow`, meter `aria-label`.

## Motion

**Ownership split:** CSS owns ambient loops; GSAP owns entrance, scroll scrub, and pointer interaction. A node is never driven by both for the same property.

- `@keyframes` live inside `@theme` with matching `--animate-*` tokens: `panel-float`, `petal-float`, `bar-shimmer`, `hint-fade`, `reveal-right`, `reveal-up`, `chevron-loop`, `bot-bob`, `status-ping`, `glow-pulse`, `sheen-sweep`, `caret-blink`, `menu-scan`, `scroll-cue`, plus cyber additions `glitch`, `scan-sweep`, `marquee`, `neon-pulse`, `code-flicker`. Register every name in the `cn.ts` tailwind-merge `animate` theme. Apply via `motion-safe:animate-*`.
- `src/lib/motion/` is the single JS entry point, mounted once from `App`. Files: `plugins.ts` (ScrollTrigger + SplitText + DrawSVG registration), `reveal.ts` (reveal, mask, scramble), `scroll.ts` (parallax, pin rail, progress), `counters.ts`, `pointer.ts` (tilt, magnetic), `index.ts` (lifecycle).
- Hook contract: `data-reveal[="up|left|right|scale"]`, `data-reveal-mask`, `data-parallax="0.18"`, `data-tilt[="card|panel"]`, `data-magnetic[="0.22"]`, `data-counter="32"` (+ `data-suffix`/`data-prefix`/`data-decimals`), `data-scramble="final text"`, `data-pin-rail` + `[data-pin-track]`, `data-progress`.
- Parallax runs at all three breakpoints with scaled travel. Pins run only at desktop widths ≥1024 and heights ≥640. Tilt and magnetic effects require pointer-fine and are disabled under reduced motion. Scroll is never hijacked (no ScrollSmoother, no `normalizeScroll`).
- Reveal pre-state: the inline head script in `index.html` sets `data-motion="js"` before first paint, only when motion is allowed. `global.css` hides `[data-reveal]` and clips `[data-reveal-mask]` only under that flag. The engine removes the flag under reduce; a 2.5 s safety timer drops it if the module never boots.
- Every entry point no-ops under `prefers-reduced-motion: reduce`, and the global reduce block pins animation/transition durations to 0.01 ms.
- New motion: CSS loop → keyframe + `--animate-*` token + `cn.ts` registration, applied behind `motion-safe:`; JS motion → a hook in `src/lib/motion/`, never a component-local GSAP script.

## Responsive

Six custom variants registered in `global.css`. Tailwind emits `@custom-variant` blocks in registration order, so **later wins without `!`** — `mobile` before `xs` is load-bearing:

| Variant       | Condition                                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `mobile:`     | `(max-width: 1023px)`                                                                                                  |
| `xs:`         | `(max-width: 400px)` — overrides `mobile:` at ≤400px by registration order                                             |
| `short-1000:` | `(min-width: 1024px) and (max-height: 1000px) and (height > 900px)`                                                    |
| `short-900:`  | `(min-width: 1024px) and (max-height: 900px) and (height > 820px)`                                                     |
| `short-820:`  | `(min-width: 1024px) and (max-height: 820px)`                                                                          |
| `compact:`    | `(min-width: 1024px) and (max-width: 1440px)` — desktop width tier; registered last so it wins over base and `short-*` |

Below 1024px the shell is a single column; the nav collapses into the accessible mobile menu and the featured rail becomes a native snap-scroll list. Parallax still runs with scaled travel; pinning requires desktop width ≥1024 and height ≥640. Check 390, 768, 1024, 1440 and landscape plus reduced motion for responsive UI changes.
