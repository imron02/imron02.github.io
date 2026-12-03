# World scene

> Read when: changing the 3D hero scene, backdrop, code rain, or asset policy.

The site has one WebGL canvas (`HoloCore` in the home section) over a fixed CSS backdrop, plus one 2D code-rain canvas. No other 3D runtime exists; every other depth effect uses CSS 3D and GSAP.

## HoloCore — the single WebGL scene

`src/three/HoloCore.ts` renders one scene with Three.js geometry and camera math, and a dedicated WebGL 2 renderer: shader-displaced country land masks on a sphere, an atmospheric rim, a seeded particle halo, and an orbit ring. `src/components/three/HoloCore.tsx` lazy-loads it when its container enters the viewport. `HoloCoreFallback.tsx` stays visible until the first frame renders or if WebGL initialization/context fails.

| Rule                       | Implementation                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| One WebGL context per page | Hero only; never add another WebGL canvas                                                                                   |
| Lazy chunk                 | Dynamic import of `src/three/HoloCore.ts` when the HoloCore container enters the viewport; main JS does not import Three.js |
| Bundle (2026-12-03)        | Initial JS 99.99 KB gzip; lazy HoloCore 65.66 KB gzip                                                                       |
| DPR caps                   | 1.25 mobile / 1.5 tablet / 1.75 desktop (`HOLO_MAX_DPR` in `src/lib/motion/config.ts`)                                      |
| Particle caps              | 900 / 1800 / 3200, seeded layout; breakpoint changes select a draw count from the same buffer                               |
| Scroll response            | `setProgress()` updates country extrusion; scene rotation runs only while visible and motion is allowed                     |
| Pause                      | Passive scroll tracking stops the loop offscreen; `visibilitychange` stops it in hidden tabs                                |
| Context loss               | `webglcontextlost` disposes the scene; CSS fallback remains visible                                                         |
| No WebGL                   | Initialization failure leaves CSS fallback visible                                                                          |
| Reduced motion             | One static, flat-land frame; no animation loop                                                                              |
| Unmount                    | Cancels pending mask creation and releases buffers, programs, textures, and the animation frame                             |
| Layout                     | Container reserves `100dvh`; canvas fills it and fits the sphere inside the shorter axis                                    |
| Semantics                  | Canvas and scene wrapper are `aria-hidden`; adjacent hero copy conveys meaning                                              |

Country rings use lossless delta encoding at the existing 1/100-degree precision. Mask rasterization yields to the browser between batches.

## Backdrop layer stack

`src/components/cyber/Backdrop.tsx` renders once from `App`, before the page content. It is fixed, `pointer-events-none`, `aria-hidden`, and static except for a CSS scan sweep.

Bottom → top:

| Layer     | Style                                                                                    |
| --------- | ---------------------------------------------------------------------------------------- |
| Base      | `bg-bg` (`#05060b`)                                                                      |
| Aurora    | radial gradients (magenta top-left, cyan bottom-right) + violet centre bloom, `blur-3xl` |
| Grid      | `cyber-grid` utility: 40px lines from `--grid-size`, opacity `--grid-opacity`            |
| Scanlines | `cyber-scanlines`: 1px line every `--scanline-gap` (3px), opacity `--scanline-opacity`   |
| Noise     | `cyber-noise`: 3px repeating-conic grain, opacity `--noise-opacity`                      |
| Vignette  | radial gradient transparent centre → `--color-bg` edge                                   |
| Sweep     | 1px horizontal gradient line, `motion-safe:animate-scan-sweep`                           |

Every color comes from an `@theme` token or `color-mix()`. No image. The backdrop stays behind content (`main` is `relative z-10`).

## Code rain

`src/components/cyber/CodeRain.tsx` mounts only in the home hero, behind content inside an isolated section.

- Canvas DPR capped at 1.5; columns capped at 90 and derived from width.
- `requestAnimationFrame` loop throttled to ~20 fps; glyphs use primary/secondary neon tokens.
- `IntersectionObserver` pauses offscreen; `visibilitychange` pauses hidden tabs.
- Reduced motion skips setup entirely; canvas is absent.
- `aria-hidden`; no interaction or layout contribution.

## Image treatment

Site art remains existing WebP files in `public/images/`. Neon treatment comes from CSS, not added assets.

| Art                               | Treatment                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `workspace.webp`                  | Hero frame: `saturate(0.75) contrast(1.15)`, magenta/cyan blend overlay, bottom fade, scanlines, `data-tilt="panel"` + `data-parallax="0.05"` |
| `quest-01…18.webp`                | Project thumbnails: dimmed at rest, scale + full opacity on hover, gradient fade into card body                                               |
| `avatar.webp` / `character*.webp` | Existing content art; CSS-only treatment                                                                                                      |
| Page backgrounds                  | None. `Backdrop` fills viewport; content panels use `bg-surface*`                                                                             |

Rules:

- Images keep explicit `width`/`height`; hero art uses eager loading, high fetch priority, and async decoding.
- Decorative images use `alt=""`.
- Tilt applies to card wrappers, never text nodes.
- Parallax scales per breakpoint and is disabled under reduced motion.

## Asset policy

- No new images, fonts, textures, or media without explicit approval.
- Textures use CSS gradients/utilities and theme tokens.
- Extend the existing WebP set only when a page needs a new crop; regenerate from `design/CV-Game-assets/` using the documented Pillow recipe.
- Public asset paths use `asset()` from `src/lib/asset.ts`, prefixing `import.meta.env.BASE_URL`.

## Motion invariants

- Backdrop motion is CSS-only and `motion-safe:`; GSAP never drives these layers.
- Reduced-motion CSS neutralizes animation; JS motion listener removes reveal pre-states and stops WebGL loops.
- Code rain and boot overlay are absent under reduced motion.
