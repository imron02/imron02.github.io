/**
 * Resolve a `public/` asset against the configured Vite base.
 *
 * GitHub Pages serves the site from a sub-path in some setups, so every image,
 * icon, or model reference must go through this helper instead of a leading
 * `/`. Pass the path as stored on disk, e.g. `asset("images/workspace.webp")`.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, "")}`;
}
