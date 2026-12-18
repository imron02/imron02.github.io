import { layers } from "../data/story.ts";
export type Mode = "full" | "lite" | "static";
export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export function pose(progress: number) {
  const p = clamp(progress);
  const close = clamp((1 - p) / 0.07);
  const angle = -0.54 * clamp(p / 0.15) * close;
  const active = layers.findIndex(({ start, end }) => p >= start && p < end);
  // Open gaps successively from front to back. Center on the outside faces.
  const gaps = layers.map(({ start, end }) => clamp((p - start) / (end - start)) * close);
  const depths = layers.map(
    (_, i) => (2 - i) * 0.065 + gaps.slice(i).reduce((a, b) => a + b, 0) * 1.65 - gaps[i]! * 0.82,
  );
  const center = (depths[0]! + depths[4]!) / 2;
  return { active, angle, depths: depths.map((d) => d - center) };
}
