# Architecture

> Read when: composing the shell, adding a section, touching motion, or checking the JS budget.

## Beyond the Code prototype

The local branch `portfolio-3d` starts at `7c16a59c7961cbf7100bf98be00888e2d1effd12`. The previous release is documented below for rollback. The prototype keeps Vite, React, pnpm, a root base and native hash navigation. No publish step runs during local verification.

- **P0**. The public archive and local data have the same 19 project titles in order. The public page also matched all 19 project hashes and all seven localized company and role names. The English Freelance entry is labeled Lepas in Indonesian. `src/data/projects.ts` drops the four placeholder destinations for q015–q018. `tests/data.test.mjs` checks legacy IDs, local translations, chapter references, layer boundaries and reverse poses. The old entry was 107.18 KB gzip. The local preview transferred 461,819 resource bytes at the baseline sample. Local captures are in `/private/tmp/baseline.png` and `/private/tmp/live.png`.
- **P1**. `src/App.tsx` renders the story and contact before profile, work, skills and experience. `src/data/story.ts` supplies bilingual copy. `src/story/Story.tsx` handles chapter links and focus. `#reel` leads to the existing video, and direct project links open native details. The shell skips the boot overlay and starts with sound off. The header stores explicit view choices under `imron:view`. Static mode skips the 3D import. Short screens use document flow.
- **P2**. `src/story/Mobile.tsx` measures the distance between the section and its sticky child. A native scroll listener feeds `src/story/progress.ts`. A single lazy React Three Fiber canvas in `src/three/Phone.tsx` replaces the globe in the rendered page. It draws on demand with an orthographic camera. Five boxes use local SVG illustrations from `src/story/screens.ts`. The same illustrations provide the static fallback. Existing GSAP and ScrollTrigger hooks handle archive effects. Story layout uses a CSS module and global theme tokens.
- **P3–P4**. The desk uses existing workspace art. The dashboard, service path and retrieval example are HTML illustrations. A continuous camera journey, production GLBs, final posters and material work remain pending physical phone review. No production dashboard data or external artwork was added.
- **P5**. Run `pnpm run lint`, `pnpm format:check`, `pnpm check`, `pnpm test`, `pnpm build`, then `pnpm test:e2e`. Build runs the data and progress tests. The Pages workflow runs browser checks before artifact upload. Playwright writes six chapters and five layer screenshots per viewport to `test-results/story-story-<width>/`. Local runs use installed Chrome and CI uses Playwright Chromium.

### Local review evidence

Chrome headless ran at 360×800, 390×844, 768×1024, 1366×768 and 1440×900. The five viewport checks, static archive with axe, mode and context loss, missing 3D chunk, native navigation and video dialog passed. A separate WebGL-disabled test passed. The axe scan covered the English static page. The video check covered initial pause and the dialog.

Resource Timing samples at 850 ms totaled 307,071 bytes on the smaller two profiles and 339,563 bytes on the other three, excluding the navigation document. The lazy phone module transferred another 241,729 bytes. Vite reports 920.53 KB minified and 243.47 KB gzip for that chunk and warns about its uncompressed size. This exceeds the previous globe chunk budget. A 60-step scroll sampled 16.31 ms per animation frame at 360 px and 16.62 ms at 1366 px. These are headless scheduling samples. Physical GPU throughput, field vitals, memory growth across repeated journeys, screen readers, video transcript, real Android and iOS, and matching against a final mockup remain unverified.

## Previous release reference

One static HTML page built by Vite + React 19 + TypeScript. No router, no SSR, no backend, no store. Six scroll sections share the same document; nav is anchor + scroll spy. Content comes from `src/data/*` and is rendered by React components.

| Section       | Content source                                                                            | Role                                                                           |
| ------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `#home`       | `profile.ts`, `projects.ts`, `experience.ts`, `locales/profile.ts`, `locales/messages.ts` | Boot, glitch H1, HoloCore 3D, stats, marquee, featured rail                    |
| `#about`      | `profile.ts`, `attributes.ts`, `experience.ts`, `skills.ts`, `locales/*`                  | Identity, terminal bio, portrait showreel, fact tiles, career preview, toolkit |
| `#work`       | `projects.ts`, `tech.ts`, `locales/projects.ts`                                           | 19 projects, filter, 3D card stack, project summary                            |
| `#skills`     | `skills.ts`, `locales/skills.ts`                                                          | Category grid, meters, artifact cards, research log                            |
| `#experience` | `experience.ts`, `locales/experience.ts`                                                  | DrawSVG timeline, depth rail, current-role summary, counters                   |
| `#contact`    | `contact.ts`, `profile.ts`, `locales/contact.ts`                                          | Typing terminal, channel cards, 3D portal, mailto CTA                          |

Deep links use `#project-<id>` anchors; every section carries `scroll-mt-28` so the sticky header never covers a target.

## Localization

English and Indonesian share one page and its existing anchor URLs. First visit defaults to Indonesian; only explicit choices persist under `localStorage["imron:locale"]`. Invalid or unavailable storage also defaults to Indonesian. `<html lang>`, title, and description follow the selected locale; Open Graph metadata stays Indonesian for the shared URL.

Canonical English content remains in `src/data/*`. Indonesian content lives in `src/data/locales/*` overlays keyed by stable data IDs. UI copy lives in `src/data/locales/messages.ts`; `SECTION_IDS` is the shared anchor identity for scroll spy, header, and footer. Do not translate IDs, product/company names, URLs, asset paths, or measured values.

## Shell

```
index.html
├─ pre-paint script      `data-motion="js"` only when JS + motion allowed, 2.5 s safety timer
└─ #root
   └─ App
      └─ LocaleContext.Provider  locale state; wraps the page shell and every section
         ├─ Backdrop        fixed z-0, aria-hidden, CSS gradients only
         ├─ skip link       first focusable, jumps to #main
         ├─ BootOverlay     one per session, ≤0.8 s, skipped under reduced motion
         ├─ div             `.mx-auto max-w-300 px-4 sm:px-6`
         │  ├─ SiteHeader   sticky neon chrome, anchor nav, mobile menu, language picker
         │  ├─ main#main    relative z-10, holds the six sections
         │  └─ SiteFooter   marquee ticker + anchor nav + status
         ├─ ScrollProgress  fixed top bar, `data-progress`
         └─ Reticle         pointer-fine cursor ring, aria-hidden
```

The root wrapper is `overflow-x-clip`; the Backdrop is fixed behind it. Do not add a full-page opaque wrapper — it hides the backdrop.

## Shell hooks

| Hook                    | File                                   | Contract                                                                                                                                                                                          |
| ----------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useActiveSection(ids)` | `src/hooks/useActiveSection.ts`        | One `IntersectionObserver` over the section elements; the section crossing the `-25% / -55%` band wins; returns the id used for `aria-current="location"` in header and footer                    |
| Boot sequence           | `src/components/cyber/BootOverlay.tsx` | `sessionStorage["imron:boot"]`, 600 ms plus a 200 ms fade, dismiss on key/pointer/wheel/touch, `role="status"` readout, every timer cleared on unmount                                            |
| Mobile menu             | `src/components/site/SiteHeader.tsx`   | Opens from the trigger, moves focus to the first link, Tab cycles inside only while open, Escape/outside click closes, focus returns to the trigger                                               |
| Interaction feedback    | `src/hooks/useInteractionFeedback.ts`  | One delegated `click` listener plays a synthesized glitch stutter and a short vibration on controls only; on by default, muted from the header toggle, 50 ms cooldown, `data-no-feedback` opt-out |

`SECTION_IDS` in `src/data/locales/messages.ts` is the single source of section identity; each locale catalog supplies its navigation label.

## Motion engine

Single entry point: `src/lib/motion/index.ts`, loaded at idle from `App`. It reads declarative data attributes, never stores copy, and can stop/re-arm localized text hooks without restarting scroll, reveal, or pin work.

| File            | Owns                                                                                                                                                                                      |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `config.ts`     | `MOTION_QUERIES`, `REVEAL_MOTION`, `PARALLAX_MOTION`, `SPLIT_TYPE`, `currentBreakpoint()`, `revealAmount()` — every breakpoint number lives here                                          |
| `plugins.ts`    | Registers `ScrollTrigger`, `SplitText`, `DrawSVGPlugin` once                                                                                                                              |
| `useMotion.ts`  | `idle import + `destroyMotion()`cleanup, once from`App`                                                                                                                                   |
| `reveal.ts`     | IntersectionObserver batches for `data-reveal`; ScrollTrigger for `data-reveal-mask` (a `clip-path` pre-state hides the node from observers); `data-scramble` decode                      |
| `scroll.ts`     | `data-parallax` scrub, `data-pin-rail` + `[data-pin-track]` pin, `data-progress`, debounced refresh                                                                                       |
| `split.ts`      | `data-split` treatment per breakpoint                                                                                                                                                     |
| `counters.ts`   | `data-counter` count-up with prefix/suffix/decimals                                                                                                                                       |
| `pointer.ts`    | `data-tilt` rotation + glare, `data-magnetic` pull                                                                                                                                        |
| `typewriter.ts` | one-shot `data-typewriter` typing; accessible source node holds the full copy                                                                                                             |
| `index.ts`      | `initMotion`, `teardownMotion`, `refreshMotion`, `destroyMotion`, `stopLocalizedTextMotion`, `syncLocalizedTextMotion`; locale switches re-arm only scramble, split, and typewriter hooks |

Motion matrix (source: `src/lib/motion/config.ts`):

| Rule                               | Mobile `<768`          | Tablet `768–1023`      | Desktop `≥1024`              |
| ---------------------------------- | ---------------------- | ---------------------- | ---------------------------- |
| Reveal travel / stagger / duration | 16 px / 0.05 s / 0.5 s | 18 px / 0.06 s / 0.6 s | 24 px / 0.08 s / 0.65 s      |
| Parallax factor / ceiling          | 0.35 / 6%              | 0.6 / 10%              | 1.0 / 18%                    |
| SplitText                          | off                    | lines                  | lines + words                |
| Pin rail                           | off                    | off                    | on, plus `min-height: 640px` |
| Pointer tilt / magnetic            | off                    | pointer-fine only      | pointer-fine only            |

Rules:

- Parallax runs on every breakpoint; only its travel is scaled. Pin rail is desktop-only; tilt and magnetic require pointer-fine at tablet/desktop. Nothing runs under `prefers-reduced-motion: reduce`.
- Scroll is never hijacked: no ScrollSmoother, no `normalizeScroll`; at most one pinned rail.
- `gsap.matchMedia` owns the parallax/pin/split contexts; on a breakpoint change each context kills its tweens and reverts its inline styles, and `data-pinned` is removed so no orphaned `pin-spacer` survives.
- Reveal uses one IntersectionObserver and computes the offset when a batch enters view. CSS holds the offscreen pre-state. Masks use a one-shot ScrollTrigger because fully clipped elements do not report intersection.
- Global pointer listeners are delegated and passive; unmount disconnects observers, kills tweens/triggers, and removes listeners.
- `ScrollTrigger.config({ ignoreMobileResize: true })`; scrub tweens use `invalidateOnRefresh`; resize/orientation refresh is debounced 180 ms.
- If reduced motion turns on at runtime, `teardownMotion()` kills every trigger and drops `data-motion`; turning it back off re-inits the engine without a reload.
- The typewriter types once on intersection. The full copy stays in a visible source node for reduced motion and no-JS; the animated `aria-hidden` layer only shows while `data-motion="js"` is set, so screen readers receive the bio once.
- CSS ambient loops and GSAP never animate the same property on the same node.
- Dev builds expose `window.__motion = { triggers, reinit }` for verification scripts only; it does not exist under reduce or in production.

Hook contract (consumed by sections, implemented by the engine):

| Hook                               | Value                                                  | Gate                                             |
| ---------------------------------- | ------------------------------------------------------ | ------------------------------------------------ |
| `data-reveal`                      | optional `up\|left\|right\|scale`                      | motion only                                      |
| `data-reveal-mask`                 | —                                                      | motion only                                      |
| `data-parallax`                    | number, base amount                                    | all, scaled per breakpoint                       |
| `data-tilt`                        | `card\|panel`                                          | pointer fine, no reduce                          |
| `data-magnetic`                    | optional strength                                      | pointer fine, no reduce                          |
| `data-counter`                     | number (+ `data-prefix`/`data-suffix`/`data-decimals`) | motion only                                      |
| `data-scramble`                    | final text                                             | motion only                                      |
| `data-pin-rail` + `data-pin-track` | —                                                      | desktop ≥1024 + 640 px height, no reduce         |
| `data-progress`                    | —                                                      | motion only                                      |
| `data-split`                       | —                                                      | tablet lines, desktop lines + words              |
| `data-typewriter`                  | final text                                             | motion only; types once when visible             |
| `data-holo`                        | —                                                      | viewport tracking for the lazy Three.js HoloCore |

`data-draw`, `data-depth`, and `data-flip` are section-specific hooks; `DrawSVG` and `Flip` are registered by the shared plugin module and used by experience/work.

The Home HoloCore lazy-loads its WebGL 2 renderer and Three.js geometry when the canvas container enters the viewport. Its WebGL canvas fills a `100dvh` container and fits the sphere to the shorter canvas axis, including maximum relief. Country masks displace the sphere as it moves through the page; a seeded particle halo, atmospheric rim, and orbit ring add depth. The renderer pauses offscreen or while the tab is hidden. Breakpoint resize updates DPR and particle count. Reduced motion renders a single flat-land frame, with no animation loop. WebGL initialization failure or context loss leaves the CSS fallback visible.

Chrome passed 390×844, 768×1024, 1024×768, 1440×900, and 844×390 with no horizontal overflow. The web canvas filled its container at all five sizes. Repeated viewport changes returned to four triggers without a pin on mobile/tablet and five with one pin on desktop. Chrome touch emulation scrolled the native snap rail horizontally. Reduced-motion toggles cleared all pins and restored a stable trigger set. A physical iPhone is still needed to verify Safari URL-bar resize and hardware touch.

## Boot sequence

1. The inline head script sets `data-motion="js"` before paint only when JS is available and motion is allowed.
2. `BootOverlay` reads `sessionStorage`, shows for ≤0.8 s, updates its readout, and dismisses on key/pointer/wheel/touch.
3. The overlay sits above content (`z-100`) but never removes content from the DOM.
4. If the motion module never boots, the 2.5 s timer drops `data-motion`, so no reveal pre-state can stick.

## Bundle

`pnpm build` reports the CSS entry, JavaScript chunks, and fonts. The hard budget is ≤100 KB initial JS, ≤150 KB lazy 3D, and ≤250 KB total.

2026-12-07 production build, gzip sizes in KB:

| Chunk                 |   Size |
| --------------------- | -----: |
| Initial entry         |  99.99 |
| HoloCore              |  65.66 |
| GSAP and motion hooks |  61.45 |
| Skills content        |   6.81 |
| About showreel        |   1.85 |
| Code rain             |   1.29 |
| Interaction feedback  |   1.48 |
| Icon button           |   0.55 |
| Total                 | 239.08 |

Phase 2 reduced the initial entry from 167.40 KB and HoloCore from 186.52 KB. The initial entry keeps the page shell and its anchors. GSAP, skills content, code rain, the About showreel, and interaction feedback each have separate async chunks. At 640 px and wider the hero image is preloaded from the initial HTML; below 640 px it renders as a 64 px strip and preloads the 640w variant, `workspace-640.webp`. HoloCore waits for the first contentful paint before importing the 3D chunk, so the module cannot compete with the hero for LCP. Reduced-motion visitors skip that import entirely.

Chrome DevTools measured the following with cache disabled on the local production preview. The mobile profile used 390×844, 4× CPU slowdown, 150 ms latency, and 1.6 Mbps download.

| Profile                         |    LCP |     CLS | Longest task during initial load |
| ------------------------------- | -----: | ------: | -------------------------------: |
| DevTools mobile, before Phase 2 | 3.20 s | 0.01565 |                           500 ms |
| DevTools mobile, after Phase 2  | 1.33 s | 0.00002 |                            58 ms |
| DevTools desktop, after Phase 2 | 0.12 s |       0 |              No task above 50 ms |

Lighthouse 13.6.0 in the final revision scored performance 100 and accessibility 100 on both profiles. Mobile reported 0.8 s FCP, 0.8 s LCP, 0 ms TBT, and 0 CLS, with the hero H1 as the LCP element. Desktop reported 0.2 s FCP, 0.7 s LCP, 0 ms TBT, and 0.001 CLS, with the workspace image as the LCP element. The earlier mobile 2.98 s LCP was returned to 0.8 s by cropping the workspace frame below 640 px and gating its preload.

Chrome recorded a separate desktop trace while scrolling to the globe, with no task above 50 ms in that run. Disabling WebGL displayed the decorative CSS fallback, and the hero remained complete with reduced motion enabled. Keyboard testing covered the skip link, mobile menu, work filtering, and visibility of all six pinned desktop cards. Chrome's accessibility tree showed one named H1 and labeled interactive controls. A WCAG AA sweep of 53 visible text/background pairs found no failures; the lowest ratio was 5.85:1 for primary text. Physical iPhone and manual screen-reader validation remain outside this environment.

## Where new code goes

| Kind                          | Location                                                 |
| ----------------------------- | -------------------------------------------------------- |
| Sections                      | `src/sections/<name>/` — one exported component per file |
| Site chrome                   | `src/components/site/`                                   |
| Cyber primitives              | `src/components/cyber/`                                  |
| Shared UI controls            | `src/components/ui/`                                     |
| React hooks                   | `src/hooks/`                                             |
| Motion hooks                  | `src/lib/motion/`                                        |
| 3D scene                      | `src/three/` (lazy chunk)                                |
| Class helpers / text recipes  | `src/lib/cn.ts`, `src/lib/typography.ts`                 |
| Content                       | `src/data/`                                              |
| Tokens / variants / keyframes | `src/styles/global.css` (only stylesheet)                |

## Imports and paths

- All relative imports extensionless (`../data/profile`), matching `moduleResolution: "Bundler"`.
- No `@/` aliases.
- Every `public/` asset goes through `asset()` from `src/lib/asset.ts`, which prefixes `import.meta.env.BASE_URL`.
