/**
 * Tiny synthesized click, created on first user gesture so autoplay policy
 * never blocks it. One shared context keeps the cost at zero when unused.
 */

const THROTTLE_MS = 70;
const CRUSH_LEVELS = 3;

/** Coarse 4-level transfer curve: deliberate bitcrush. */
const CRUSH_CURVE = (() => {
  const curve = new Float32Array(1024);
  for (let index = 0; index < curve.length; index += 1) {
    const x = (index / (curve.length - 1)) * 2 - 1;
    curve[index] = (Math.round(((x + 1) / 2) * CRUSH_LEVELS) / CRUSH_LEVELS) * 2 - 1;
  }
  return curve;
})();

let context: AudioContext | null = null;
let lastPlayed = 0;

function getContext(): AudioContext | null {
  if (!context) {
    try {
      context = new AudioContext();
    } catch {
      return null;
    }
  }
  return context;
}

export function playClick(): void {
  const now = performance.now();
  if (now - lastPlayed < THROTTLE_MS) return;
  lastPlayed = now;

  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();

  const start = ctx.currentTime;
  const master = ctx.createGain();
  const shaper = ctx.createWaveShaper();
  const lowpass = ctx.createBiquadFilter();
  const highpass = ctx.createBiquadFilter();

  master.gain.setValueAtTime(0.8, start);
  lowpass.type = "lowpass";
  lowpass.frequency.setValueAtTime(5200, start);
  highpass.type = "highpass";
  highpass.frequency.setValueAtTime(2400, start);

  shaper.curve = CRUSH_CURVE;
  shaper.oversample = "none";

  // Glitch attack: very short band-limited noise burst.
  const noiseDuration = 0.006;
  const buffer = ctx.createBuffer(
    1,
    Math.max(1, Math.floor(ctx.sampleRate * noiseDuration)),
    ctx.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  const noiseGain = ctx.createGain();
  noise.buffer = buffer;
  noiseGain.gain.setValueAtTime(0.03, start);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, start + noiseDuration);

  // Data-corrupt stutter: three hard pitch jumps, no glide.
  const oscillator = ctx.createOscillator();
  const oscillatorGain = ctx.createGain();
  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(1760, start);
  oscillator.frequency.setValueAtTime(880, start + 0.018);
  oscillator.frequency.setValueAtTime(1320, start + 0.038);
  oscillatorGain.gain.setValueAtTime(0.0001, start);
  oscillatorGain.gain.exponentialRampToValueAtTime(0.022, start + 0.002);
  oscillatorGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.062);

  // Detuned twin adds a metallic beat under the stutter.
  const twin = ctx.createOscillator();
  const twinGain = ctx.createGain();
  twin.type = "square";
  twin.detune.setValueAtTime(7, start);
  twin.frequency.setValueAtTime(1760, start);
  twin.frequency.setValueAtTime(880, start + 0.018);
  twin.frequency.setValueAtTime(1320, start + 0.038);
  twinGain.gain.setValueAtTime(0.0001, start);
  twinGain.gain.exponentialRampToValueAtTime(0.012, start + 0.002);
  twinGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.06);

  noise.connect(highpass).connect(noiseGain).connect(master);
  oscillator.connect(oscillatorGain).connect(master);
  twin.connect(twinGain).connect(master);
  master.connect(shaper).connect(lowpass).connect(ctx.destination);

  oscillator.start(start);
  oscillator.stop(start + 0.064);
  twin.start(start);
  twin.stop(start + 0.062);
  noise.start(start);
  noise.stop(start + noiseDuration);

  oscillator.addEventListener(
    "ended",
    () => {
      oscillator.disconnect();
      oscillatorGain.disconnect();
      master.disconnect();
      shaper.disconnect();
      lowpass.disconnect();
    },
    { once: true },
  );
  twin.addEventListener(
    "ended",
    () => {
      twin.disconnect();
      twinGain.disconnect();
    },
    { once: true },
  );
  noise.addEventListener(
    "ended",
    () => {
      noise.disconnect();
      highpass.disconnect();
      noiseGain.disconnect();
    },
    { once: true },
  );
}
