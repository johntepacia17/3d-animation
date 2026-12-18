// timeline.ts — "How a Jet Engine Works" (9:16 Shorts/Reels). Timing comes from the voiceover word timings in words.json
// (public/jet-voiceover.mp3, Whisper base.en aligned to the script). Scene boundaries sit on sentence starts.
import words from './words.json';

export const FPS = 30;
export const AUDIO = 'jet-voiceover.mp3';
export const DURATION = 41.4; // voiceover 39.1 s + tail for the end card

export type Word = { word: string; line: number; start: number; end: number };
export const WORDS: Word[] = (words as { words: Word[] }).words;
const lineStart = (i: number) => WORDS.find((w) => w.line === i)!.start;
const cut = (i: number) => +(lineStart(i) - 0.15).toFixed(2); // cut just before the sentence begins

export const SCENES = {
  A: [0, cut(1)],          // hero shot — the question
  B: [cut(1), cut(2)],     // cutaway reveal — four steps
  C: [cut(2), cut(3)],     // 1 SUCK — fan
  D: [cut(3), cut(4)],     // 2 SQUEEZE — compressor
  E: [cut(4), cut(5)],     // 3 BANG — combustor
  F: [cut(5), cut(6)],     // 4 BLOW — turbine + exhaust
  G: [cut(6), cut(7)],     // bypass twist
  H: [cut(7), DURATION],   // end card
} as const;
export type SceneId = keyof typeof SCENES;
const IDS = Object.keys(SCENES) as SceneId[];
export const sceneAt = (t: number): SceneId => IDS.find((k) => t >= SCENES[k][0] && t < SCENES[k][1]) ?? 'H';
export const CUTS = IDS.slice(1).map((k) => SCENES[k][0] as number);
// time within a scene, normalised 0..1
export const sceneK = (t: number, id: SceneId) => clamp((t - SCENES[id][0]) / (SCENES[id][1] - SCENES[id][0]));

// start time of the first word containing `needle` at or after `from`
export const at = (needle: string, from = 0) => WORDS.find((w) => w.start >= from && w.word.toLowerCase().includes(needle))?.start ?? from;

export const W = {
  ton400: at('400'), four: at('four'), suck: at('suck'), squeeze: at('squeeze'), bang: at('bang'), blow: at('blow'),
  fan: at('fan', SCENES.C[0]), ton: at('ton', SCENES.C[0]), compressor: at('compressor'), forty: at('forty'), fuel: at('fuel'), lava: at('lava'),
  turbine: at('turbine'), drives: at('drives'), blasts: at('blasts'), twist: at('twist'), most: at('most'), cold: at('cold'), around: at('around'),
};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
export const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const easeOutBack = (k: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
export const hash = (x: number) => { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// piecewise-linear interpolation through [x, y] points
export const pw = (pts: [number, number][], x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]));
  return pts[pts.length - 1][1];
};
