// timeline.ts — scene timing (seconds, from the voiceover word timings) + small math helpers.
export const FPS = 30;
export const DURATION = 46.7; // voiceover 45.2 s + tail for the end card

export const SCENES = {
  A: [0, 5.5],       // "What if you could use 100% of your brain? Movies say you'd become a genius."
  B: [5.5, 9.8],     // "But here's the twist. You already use almost all of it."
  C: [9.8, 12.6],    // "The 'ten percent' idea is a myth."
  D1: [12.6, 14.6],  // "Brain scans show activity across"
  D2: [14.6, 17.4],  // "virtually the whole brain over the course of a day."
  D3: [17.4, 18.9],  // "Even while you sleep."
  E1: [18.9, 19.9],  // "Your brain holds"  (push into the face)
  E2: [19.9, 22.2],  // "about eighty-six billion neurons."  (short neuron fly-through)
  F: [22.2, 27.3],   // "two percent of your body weight ... twenty percent of your energy."
  G: [27.3, 33.95],  // "So what if every neuron fired at once? ... like a seizure."
  H: [33.95, 37.5],  // "Too much signal, and no pattern to carry any meaning."
  I: [37.5, 43.35],  // "The brain's real power ... which parts fire, and when."  (the catch)
  J: [43.35, 46.7],  // "Follow for more what-ifs."
} as const;
export type SceneId = keyof typeof SCENES;
const IDS = Object.keys(SCENES) as SceneId[];
export const sceneAt = (t: number): SceneId => IDS.find((k) => t >= SCENES[k][0] && t < SCENES[k][1]) ?? 'J';
export const local = (t: number, id: SceneId) => t - SCENES[id][0];
export const CUTS = IDS.slice(1).map((k) => SCENES[k][0] as number);

// key word times (global seconds)
export const W = {
  hundred: 0.92, genius: 4.66, already: 7.1, almostAll: 8.2, ten: 10.06, myth: 11.68,
  scans: 12.78, day: 15.86, sleep: 18.12, eightySix: 20.02, neurons: 21.1, two: 22.66, twenty: 25.22,
  every: 28.12, fired: 29.04, genius2: 31.5, seizure: 33.22, signal: 34.58, pattern: 35.62,
  power: 38.46, which: 40.94, when: 42.52,
};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
export const easeIn = (k: number) => k * k * k;
export const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const easeOutBack = (k: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
export const hash = (x: number) => { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const rng = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
