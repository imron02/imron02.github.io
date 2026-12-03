type Motion = typeof import("./index");

let motion: Motion | undefined;

export function getLoadedMotion(): Motion | undefined {
  return motion;
}

export async function loadMotion(): Promise<Motion> {
  motion ??= await import("./index");
  return motion;
}
