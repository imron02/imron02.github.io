import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Matrix4,
  PerspectiveCamera,
  SphereGeometry,
  TorusGeometry,
} from "three";
import { HOLO_MAX_DPR, HOLO_PARTICLE_COUNT, currentBreakpoint } from "../lib/motion/config";
import { createLandMasks } from "./landMasks";
import { createRenderer } from "./holoRenderer";
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
  globeFragmentShader,
  globeVertexShader,
  haloFragmentShader,
  haloVertexShader,
  rimFragmentShader,
  rimVertexShader,
  ringFragmentShader,
  ringVertexShader,
} from "./holoShaders";

export interface HoloCoreHandle {
  canvas: HTMLCanvasElement;
  hasRendered(): boolean;
  resize(): void;
  setProgress(progress: number): void;
  setRunning(running: boolean): void;
  setRotating(rotating: boolean): void;
  dispose(): void;
}

const MAX_RELIEF = 0.28;

function makeParticles(count: number): BufferGeometry {
  let seed = 7351;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index += 1) {
    const y = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const radius = 1.12 + random() * 0.48;
    const ring = Math.sqrt(1 - y * y) * radius;
    positions[index * 3] = Math.cos(angle) * ring;
    positions[index * 3 + 1] = y * radius;
    positions[index * 3 + 2] = Math.sin(angle) * ring;
  }
  return new BufferGeometry().setAttribute("position", new BufferAttribute(positions, 3));
}

export async function createHoloCore(
  mount: HTMLDivElement,
  signal: AbortSignal,
): Promise<HoloCoreHandle | undefined> {
  signal.throwIfAborted();
  const canvas = document.createElement("canvas");
  const renderer = createRenderer(canvas);
  if (!renderer) return undefined;

  const { gl } = renderer;
  try {
    const masks = await createLandMasks(signal);
    signal.throwIfAborted();
    const scene = createScene(mount, renderer, masks);
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    mount.appendChild(canvas);

    let running = false;
    let rotating = false;
    let rendered = false;
    let disposed = false;
    let frame = 0;
    let previousTime = 0;
    let rotation = 0;
    let progress = 0;
    let breakpoint = currentBreakpoint();

    function render() {
      scene.draw(rotation, progress, HOLO_PARTICLE_COUNT[breakpoint]);
      rendered = true;
    }

    function animate(time: number) {
      if (rotating && previousTime > 0) {
        rotation += Math.min(time - previousTime, 50) * 0.00012;
      }
      previousTime = time;
      render();
      frame = window.requestAnimationFrame(animate);
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = mount;
      if (!width || !height || disposed) return;
      breakpoint = currentBreakpoint();
      const dpr = Math.min(window.devicePixelRatio || 1, HOLO_MAX_DPR[breakpoint]);
      const pixelWidth = Math.floor(width * dpr);
      const pixelHeight = Math.floor(height * dpr);
      if (canvas.width === pixelWidth && canvas.height === pixelHeight && rendered) return;
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      scene.fit(width / height);
      render();
    }

    resize();
    return {
      canvas,
      hasRendered: () => rendered && canvas.clientWidth === mount.clientWidth,
      resize,
      setProgress(next) {
        const value = Math.max(0, Math.min(1, next));
        if (progress === value) return;
        progress = value;
        if (!running) render();
      },
      setRunning(next) {
        if (running === next || disposed) return;
        running = next;
        if (running) {
          previousTime = 0;
          frame = window.requestAnimationFrame(animate);
        } else {
          window.cancelAnimationFrame(frame);
        }
      },
      setRotating(next) {
        rotating = next;
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        window.cancelAnimationFrame(frame);
        renderer.dispose();
        canvas.remove();
      },
    };
  } catch (error) {
    renderer.dispose();
    canvas.remove();
    throw error;
  }
}

function createScene(
  mount: HTMLDivElement,
  renderer: NonNullable<ReturnType<typeof createRenderer>>,
  masks: Awaited<ReturnType<typeof createLandMasks>>,
) {
  const { gl, geometry, program, texture } = renderer;
  const tokens = getComputedStyle(mount);
  const color = (name: string) => new Color(tokens.getPropertyValue(name).trim());
  const camera = new PerspectiveCamera(38, 1, 0.1, 20);
  const model = new Matrix4();
  const ringModel = new Matrix4();
  const ringTilt = new Matrix4()
    .makeRotationX(1.08)
    .multiply(new Matrix4().makeRotationY(0.18))
    .multiply(new Matrix4().makeRotationZ(-0.24));

  texture(masks.land, 0);
  texture(masks.height, 1);
  texture(masks.stagger, 2);

  const globe = program(globeVertexShader, globeFragmentShader);
  const atmosphere = program(atmosphereVertexShader, atmosphereFragmentShader);
  const rim = program(rimVertexShader, rimFragmentShader);
  const halo = program(haloVertexShader, haloFragmentShader);
  const ring = program(ringVertexShader, ringFragmentShader);

  const sphereMesh = geometry(new SphereGeometry(1, 128, 96));
  const atmosphereMesh = geometry(new SphereGeometry(1.08, 64, 48));
  const rimMesh = geometry(new SphereGeometry(1.025, 64, 48));
  const haloMesh = geometry(makeParticles(Math.max(...Object.values(HOLO_PARTICLE_COUNT))));
  const ringMesh = geometry(new TorusGeometry(1.2, 0.0025, 6, 180));
  const blue = color("--color-neon-secondary");
  const pink = color("--color-primary");
  const soft = color("--color-secondary-soft");
  const deep = color("--color-surface-elevated");
  const background = color("--color-bg").convertLinearToSRGB();

  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  gl.clearColor(background.r, background.g, background.b, 1);

  globe.use();
  globe.sampler("uLand", 0);
  globe.sampler("uHeight", 1);
  globe.sampler("uStagger", 2);
  globe.scalar("uRadius", 1);
  globe.vector("uDeep", deep.r, deep.g, deep.b);
  globe.vector("uTint", blue.r, blue.g, blue.b);
  globe.vector("uRim", soft.r, soft.g, soft.b);
  globe.vector("uLandLow", blue.r, blue.g, blue.b);
  globe.vector("uLandHigh", pink.r, pink.g, pink.b);

  atmosphere.use();
  atmosphere.vector("uColor", blue.r, blue.g, blue.b);
  atmosphere.scalar("uIntensity", 0.26);

  rim.use();
  rim.vector("uColorA", blue.r, blue.g, blue.b);
  rim.vector("uColorB", pink.r, pink.g, pink.b);
  rim.scalar("uIntensity", 0.8);

  halo.use();
  halo.vector("uColor", blue.r, blue.g, blue.b);
  halo.scalar("uSize", 1.6);
  halo.scalar("uOpacity", 0.62);

  ring.use();
  const ringColor = blue.clone().convertLinearToSRGB();
  ring.vector("uColor", ringColor.r, ringColor.g, ringColor.b);

  function bindProgram(pass: ReturnType<typeof program>, matrix = model) {
    pass.use();
    pass.transform(matrix, camera.matrixWorldInverse, camera.projectionMatrix, camera.position);
  }

  return {
    fit(aspect: number) {
      camera.aspect = aspect;
      const halfAngle = Math.atan(Math.tan((camera.fov * Math.PI) / 360) * Math.min(1, aspect));
      camera.position.z = (1 + MAX_RELIEF) / Math.sin(halfAngle) / 0.98;
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
    },
    draw(rotation: number, progress: number, particleCount: number) {
      model.makeRotationY(rotation);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.enable(gl.CULL_FACE);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      bindProgram(globe);
      globe.scalar("uExtrude", progress);
      sphereMesh(gl.TRIANGLES);

      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.disable(gl.CULL_FACE);

      bindProgram(atmosphere);
      atmosphereMesh(gl.TRIANGLES);
      bindProgram(rim);
      rimMesh(gl.TRIANGLES);
      bindProgram(halo);
      haloMesh(gl.POINTS, particleCount);
      bindProgram(ring, ringModel.multiplyMatrices(model, ringTilt));
      gl.enable(gl.CULL_FACE);
      ringMesh(gl.TRIANGLES);
    },
  };
}
