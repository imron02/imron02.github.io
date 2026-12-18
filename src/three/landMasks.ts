import { LAND_COUNTRIES } from "./worldLand";

/**
 * Rasterize the Natural Earth country polygons into equirectangular masks:
 * land coverage, population lift, and a per-country stagger delay. Sampling the
 * masks on the sphere keeps the extrusion exact without triangulating thousands
 * of disconnected, pole-crossing rings.
 */

export interface LandMasks {
  land: HTMLCanvasElement;
  height: HTMLCanvasElement;
  stagger: HTMLCanvasElement;
}

const WIDTH = 2048;
const HEIGHT = 1024;

interface Mask {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
}

function makeMask(): Mask {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) throw new Error("2D canvas refused");
  context.fillStyle = "#000000";
  context.fillRect(0, 0, WIDTH, HEIGHT);
  return { canvas, context };
}

function project(lon: number, lat: number): [number, number] {
  return [((lon + 180) / 360) * WIDTH, ((90 - lat) / 180) * HEIGHT];
}

export function decodeRing(encoded: string): number[] {
  const coordinates: number[] = [];
  const previous: [number, number] = [0, 0];
  let value = 0;
  let shift = 0;

  for (let index = 0; index < encoded.length; index += 1) {
    const group = encoded.charCodeAt(index) - 63;
    value |= (group & 31) << shift;
    if (group >= 32) {
      shift += 5;
      continue;
    }
    const axis = coordinates.length % 2 ? 1 : 0;
    previous[axis] += value & 1 ? -(value >> 1) - 1 : value >> 1;
    coordinates.push(previous[axis] / 100);
    value = 0;
    shift = 0;
  }
  return coordinates;
}

/** Unwrapped rings only need copies at edges that they cross. */
function addRing(path: Path2D, ring: number[]): void {
  let left = Infinity;
  let right = -Infinity;
  const boundary = new Path2D();
  for (let index = 0; index < ring.length; index += 2) {
    const [x, y] = project(ring[index]!, ring[index + 1]!);
    left = Math.min(x, left);
    right = Math.max(x, right);
    if (index === 0) boundary.moveTo(x, y);
    else boundary.lineTo(x, y);
  }
  boundary.closePath();

  // Keep copies that intersect the texture, including rings unwrapped entirely
  // past an edge.
  for (
    let shift = Math.ceil(-right / WIDTH);
    shift <= Math.floor((WIDTH - left) / WIDTH);
    shift += 1
  ) {
    path.addPath(boundary, { e: shift * WIDTH });
  }
}

export async function createLandMasks(signal: AbortSignal): Promise<LandMasks> {
  const land = makeMask();
  const height = makeMask();
  const stagger = makeMask();

  const allLand = new Path2D();
  let batchStart = performance.now();

  for (const [, population, rings] of LAND_COUNTRIES) {
    const country = new Path2D();
    for (const ring of rings) addRing(country, decodeRing(ring));
    allLand.addPath(country);

    const lift = Math.round((0.02 + population * 0.26) * 255);
    const delay = Math.round((1 - population) * 255);
    height.context.fillStyle = `rgb(${lift},${lift},${lift})`;
    stagger.context.fillStyle = `rgb(${delay},${delay},${delay})`;
    height.context.fill(country);
    stagger.context.fill(country);

    if (performance.now() - batchStart >= 12) {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
      signal.throwIfAborted();
      batchStart = performance.now();
    }
  }

  land.context.fillStyle = "#ffffff";
  land.context.fill(allLand);
  return { land: land.canvas, height: height.canvas, stagger: stagger.canvas };
}
