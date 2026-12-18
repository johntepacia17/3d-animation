// Overlay.tsx — 2D layer: phrase-aware word-highlight captions, labels pinned to spoken words, cards, end card, transitions.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Fredoka';
import { loadFont as loadNunito } from '@remotion/google-fonts/Nunito';
import { SceneId, SCENES, W, WORDS, CUTS, Wd, prog, clamp, easeOutBack, easeOut, warmth } from './timeline';

const { fontFamily: TITLE } = loadFont('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: UI } = loadNunito('normal', { weights: ['900'], subsets: ['latin'] });
const GOLD = '#ffc552', CYAN = '#7fe8ff', CREAM = '#f3efe4', CORAL = '#ff6a6a', GREEN = '#7cff9b';
const outline = (glow: string) => `0 0 26px ${glow}, 0 0 4px #000, 3px 3px 0 #02050c, -3px 3px 0 #02050c, 3px -3px 0 #02050c, -3px -3px 0 #02050c`;

// ---------- captions: groups end at punctuation and at every scene cut, so a highlighted word never straddles a cut ----------
type Group = { words: Wd[]; start: number; end: number };
function buildGroups(): Group[] {
  const groups: Group[] = []; let cur: Wd[] = [];
  const flush = () => { if (cur.length) { groups.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end }); cur = []; } };
  WORDS.forEach((w, i) => {
    const prev = WORDS[i - 1], chars = cur.reduce((n, x) => n + x.word.length, 0);
    if (prev && cur.length && (/[.?!,]$/.test(prev.word) || cur.length >= 4 || chars + w.word.length > 24 || CUTS.some((c) => prev.start < c - 0.02 && c - 0.02 <= w.start))) flush();
    cur.push(w);
  });
  flush(); return groups;
}
const GROUPS = buildGroups();
function Captions({ t }: { t: number }) {
  let gi = -1; for (let k = GROUPS.length - 1; k >= 0; k--) if (t >= GROUPS[k].start - 0.05) { gi = k; break; }
  if (gi < 0) return null; const g = GROUPS[gi]; if (t > g.end + 0.4) return null;
  let cur = 0; g.words.forEach((w, i) => { if (t + 0.02 >= w.start) cur = i; });
  const chars = g.words.reduce((n, w) => n + w.word.length, 0), fs = chars > 22 ? 56 : chars > 17 ? 64 : 72;
  return (
    <div style={{ position: 'absolute', top: '79%', left: 30, right: 30, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 18, transform: 'translateY(-50%)' }}>
      {g.words.map((w, k) => { const isCur = k === cur, pop = isCur ? 1 + 0.08 * easeOut(prog(t, w.start, w.start + 0.12)) : 1;
        return <span key={k} style={{ fontFamily: TITLE, fontWeight: 700, fontSize: fs, color: isCur ? GOLD : '#ffffff', transform: `scale(${pop})`, textShadow: '0 0 6px #000, 4px 4px 0 #000, -4px 4px 0 #000, 4px -4px 0 #000, -4px -4px 0 #000' }}>{w.word.toUpperCase()}</span>; })}
    </div>
  );
}

// ---------- labels ----------
function Label({ t, at, until, text, y, color = GOLD, size = 130 }: { t: number; at: number; until: number; text: string; y: number; color?: string; size?: number }) {
  if (t < at - 0.05 || t > until) return null;
  const fit = Math.min(size, (960 / text.length - 5) / 0.62), k = easeOutBack(prog(t, at - 0.05, at + 0.3)), out = clamp((until - t) / 0.2);
  return (
    <div style={{ position: 'absolute', top: `${y * 100}%`, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${0.75 + 0.25 * k})`, opacity: clamp(k) * out }}>
      <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: fit, color, letterSpacing: 4, textShadow: outline(color), whiteSpace: 'nowrap' }}>{text}</div>
    </div>
  );
}
function Card({ t, at, until, text }: { t: number; at: number; until: number; text: string }) {
  if (t < at - 0.05 || t > until) return null;
  const k = easeOutBack(prog(t, at - 0.05, at + 0.4)), out = clamp((until - t) / 0.25);
  return (
    <div style={{ position: 'absolute', top: '6%', left: 0, right: 0, display: 'flex', justifyContent: 'center', perspective: 900, opacity: out }}>
      <div style={{ transform: `rotateX(${(1 - clamp(k)) * 90}deg)`, transformOrigin: 'top', padding: '8px 56px', borderRadius: 22, border: `4px solid ${GOLD}`, background: 'rgba(8,12,22,.82)', fontFamily: TITLE, fontWeight: 700, fontSize: 112, color: GOLD, letterSpacing: 6, textShadow: outline(GOLD) }}>{text}</div>
    </div>
  );
}
type L = [number, number, string, number, string?, number?];   // at, until, text, y, color, size
const LABELS: L[] = [
  [W.people, SCENES.A[1], 'PUBLIC FIRST', 0.2, CREAM, 120],
  [W.bribes, W.scandals - 0.05, 'NO BRIBES', 0.15, CORAL, 130], [W.scandals, W.grabs - 0.05, 'NO SCANDALS', 0.15, CORAL, 130], [W.grabs, SCENES.B[1], 'NO POWER GRABS', 0.15, CORAL, 130],
  [W.stops, SCENES.C1[1], 'LEAK STOPPED', 0.25, GREEN, 110],
  [W.trillions, W.year - 0.05, 'TRILLIONS', 0.15, GOLD, 150], [W.year, SCENES.C2[1], 'EVERY YEAR', 0.15, CORAL, 130],
  [W.hospitals, W.schools - 0.05, 'HOSPITALS', 0.15, CREAM, 130], [W.schools, W.water - 0.05, 'SCHOOLS', 0.15, CREAM, 130], [W.water - 0.1, SCENES.C3[1], 'CLEAN WATER', 0.15, CYAN, 130],
  [W.returns - 0.1, SCENES.D1[1], 'TRUST RETURNS', 0.25, GOLD, 120],
  [W.trust2, W.following - 0.05, 'TRUST IN GOVERNMENT', 0.15, GOLD, 110], [W.following, SCENES.D2[1], 'FOLLOWING THE RULES', 0.15, CREAM, 110],
  [W.cooperating, SCENES.D3[1], 'COOPERATION', 0.15, GREEN, 130],
  [W.problems - 0.1, SCENES.E1[1], 'THE BIG PROBLEMS', 0.25, CORAL, 110],
  [W.climate, W.pandemics - 0.05, 'CLIMATE', 0.15, CYAN, 150], [W.pandemics, W.nuclear - 0.05, 'PANDEMICS', 0.15, CORAL, 150], [W.nuclear, SCENES.E2[1], 'NUCLEAR RISK', 0.15, GOLD, 150],
  [W.country, W.shows - 0.6, 'NO COUNTRY ALONE', 0.14, CREAM, 120], [W.shows, SCENES.E3[1], 'EVERYONE SHOWS UP', 0.14, GOLD, 120],
  [W.twist, W.argue - 0.05, 'THE TWIST', 0.15, GOLD, 150], [W.argue, SCENES.F1[1], 'THEY\'D STILL ARGUE', 0.15, CORAL, 120],
  [W.jobs, W.freedom - 0.05, 'JOBS vs NATURE', 0.15, GOLD, 120], [W.freedom, W.who - 0.05, 'FREEDOM vs SAFETY', 0.15, CYAN, 120], [W.who, SCENES.F2[1], 'WHO PAYS FIRST?', 0.15, CORAL, 120],
  [W.good, SCENES.F3[1], 'GOOD PEOPLE DISAGREE', 0.15, CREAM, 110],
  [W.real, W.perfect - 0.05, 'THE REAL UPGRADE', 0.15, GOLD, 120], [W.perfect, SCENES.G1[1], 'NOT PERFECT LEADERS', 0.15, CREAM, 110],
  [W.strong, W.courts - 0.05, 'STRONG SYSTEMS', 0.15, GOLD, 120], [W.courts, W.free - 0.05, 'COURTS', 0.15, CREAM, 150], [W.free, W.open - 0.05, 'FREE PRESS', 0.15, CYAN, 140], [W.open, SCENES.G2[1], 'OPEN RECORDS', 0.15, GOLD, 140],
  [W.rules2, W.even - 0.03, 'RULES THAT WORK', 0.15, GOLD, 130], [W.even, SCENES.G3[1], 'EVEN WHEN PEOPLE FAIL', 0.15, CORAL, 110],
];

export const Overlay: React.FC<{ t: number; scene: SceneId }> = ({ t, scene }) => {
  const frame = useCurrentFrame();
  const dip = CUTS.reduce<number>((m, c) => Math.max(m, 1 - Math.abs(t - c) / 0.1), 0);
  const endK = easeOut(prog(t, SCENES.H[0] + 0.1, SCENES.H[0] + 0.6)), warm = warmth(t);
  return (
    <AbsoluteFill>
      <Card t={t} at={W.day - 0.05} until={SCENES.C1[1]} text="DAY 1" />
      <Card t={t} at={W.month - 0.05} until={SCENES.D1[1]} text="MONTH 1" />
      <Card t={t} at={W.year1 - 0.05} until={SCENES.E1[1]} text="YEAR 1" />
      {LABELS.map(([at, until, text, y, color, size], i) => <Label key={i} t={t} at={at} until={until} text={text} y={y} color={color} size={size} />)}
      {scene === 'H' && <div style={{ position: 'absolute', top: '13%', left: 0, right: 0, textAlign: 'center', opacity: endK, transform: `scale(${0.85 + 0.15 * endK})` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 150, color: GOLD, letterSpacing: 6, textShadow: outline(GOLD) }}>FOLLOW</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 80, color: CREAM, letterSpacing: 4, textShadow: outline(CYAN) }}>FOR MORE WHAT-IFS</div>
        <div style={{ display: 'inline-block', marginTop: 40, padding: '18px 54px', borderRadius: 60, background: '#e0302a', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 48, transform: `scale(${easeOutBack(prog(t, SCENES.H[0] + 0.5, SCENES.H[0] + 1.0))})` }}>Subscribe</div>
      </div>}
      {scene !== 'H' && <Captions t={t} />}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.06, mixBlendMode: 'screen' }}>
        <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 97} /></filter><rect width="100%" height="100%" filter="url(#n)" />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(${warm > 0.5 ? '30,12,0' : '0,0,0'},.65) 100%)` }} />
      <AbsoluteFill style={{ background: '#000', opacity: Math.max(dip * 0.85, 1 - prog(t, 0, 0.4), prog(t, SCENES.H[1] - 0.7, SCENES.H[1])) }} />
    </AbsoluteFill>
  );
};
