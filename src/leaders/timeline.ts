// timeline.ts — scene boundaries (all on phrase starts, ~0.1 s early) and word-anchored times read straight from the transcript.
import words from './words.json';
export { clamp, prog, lerp, easeOut, easeIn, easeInOut, easeOutBack, hash, rng } from '../brain/timeline';

export const FPS = 30;
export const DURATION = 64.0; // voiceover 62.5 s + tail for the end card

export const SCENES = {
  A: [0, 5.2],        // "Imagine waking up tomorrow, and every world leader works only for the people."
  B: [5.2, 9.3],      // "No bribes. No scandals. No power grabs."
  C1: [9.3, 12.3],    // "Day one, the money stops leaking."
  C2: [12.3, 16.4],   // "Estimates suggest corruption costs the world trillions of dollars a year."
  C3: [16.4, 20.7],   // "Now it flows into hospitals, schools and clean water."
  D1: [20.7, 23.4],   // "Month one, trust returns."
  D2: [23.4, 26.7],   // "Studies link trust in government to people following public rules"
  D3: [26.7, 29.0],   // "and cooperating in a crisis."
  E1: [29.0, 32.1],   // "Year one, the big problems."
  E2: [32.1, 35.0],   // "Climate. Pandemics. Nuclear risk."
  E3: [35.0, 40.4],   // "No country can solve them alone, but now everyone actually shows up to the table."
  F1: [40.4, 43.6],   // "But here's the twist. They'd still argue."
  F2: [43.6, 48.2],   // "Jobs or the environment? Freedom or safety? Who pays first?"
  F3: [48.2, 50.2],   // "Good people disagree too."
  G1: [50.2, 53.1],   // "So the real upgrade isn't perfect leaders."
  G2: [53.1, 58.0],   // "It's strong systems. Courts. A free press. Open records."
  G3: [58.0, 60.8],   // "Rules that work even when people fail."
  H: [60.8, 64.0],    // "Follow for more what-ifs."
} as const;
export type SceneId = keyof typeof SCENES;
const IDS = Object.keys(SCENES) as SceneId[];
export const sceneAt = (t: number): SceneId => IDS.find((k) => t >= SCENES[k][0] && t < SCENES[k][1]) ?? 'H';
export const local = (t: number, id: SceneId) => t - SCENES[id][0];
export const dur = (id: SceneId) => SCENES[id][1] - SCENES[id][0];
export const CUTS: number[] = IDS.slice(1).map((k) => SCENES[k][0] as number);

export type Wd = { word: string; start: number; end: number };
export const WORDS: Wd[] = (words as { words: Wd[] }).words;
const norm = (s: string) => s.toLowerCase().replace(/[^\w']/g, '');
export function T(word: string, after = 0): number {
  const m = norm(word), w = WORDS.find((x) => x.start >= after - 0.05 && norm(x.word).startsWith(m));
  if (!w) throw new Error('word not found in transcript: ' + word);
  return w.start;
}
export const W = {
  waking: T('waking'), tomorrow: T('tomorrow'), people: T('people'),
  bribes: T('bribes'), scandals: T('scandals'), grabs: T('grabs'),
  day: T('day'), stops: T('stops'), leaking: T('leaking'),
  trillions: T('trillions'), year: T('year', 12), flows: T('flows'), hospitals: T('hospitals'), schools: T('schools'), water: T('water'),
  month: T('month'), trust: T('trust'), returns: T('returns'),
  studies: T('studies'), trust2: T('trust', 23.5), government: T('government'), following: T('following'), rules: T('rules', 24), cooperating: T('cooperating'), crisis: T('crisis'),
  year1: T('year', 28), problems: T('problems'), climate: T('climate'), pandemics: T('pandemics'), nuclear: T('nuclear'),
  country: T('country'), alone: T('alone'), shows: T('shows'), table: T('table'),
  twist: T('twist'), argue: T('argue'), jobs: T('jobs'), environment: T('environment'), freedom: T('freedom'), safety: T('safety'), who: T('who'), pays: T('pays'),
  good: T('good'), disagree: T('disagree'),
  real: T('real'), upgrade: T('upgrade'), perfect: T('perfect'), strong: T('strong'), courts: T('courts'), free: T('free', 55), press: T('press'), open: T('open'), records: T('records'),
  rules2: T('rules', 57.5), even: T('even', 58), people2: T('people', 58.5), fail: T('fail'), follow: T('follow'),
};
// lighting warmth over time: cold and grey while corruption rules, warming as the world improves
export const warmth = (t: number) => (t < 5.2 ? 0 : t < 8.0 ? 0.1 : t < 12.0 ? 0.1 + 0.9 * Math.min(1, (t - 8.0) / 4.0) : 1);
