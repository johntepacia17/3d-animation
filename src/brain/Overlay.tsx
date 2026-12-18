// Overlay.tsx — 2D layer over the 3D canvas: labels synced to words, bars, captions, transitions, grain, end card.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Fredoka';
import { loadFont as loadNunito } from '@remotion/google-fonts/Nunito';
import words from './words.json';
import { SceneId, W, CUTS, SCENES, prog, clamp, easeOutBack, easeOut, lerp } from './timeline';

const { fontFamily: TITLE } = loadFont('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: UI } = loadNunito('normal', { weights: ['900'], subsets: ['latin'] });
const GOLD = '#ffc552', CYAN = '#7fe8ff', CREAM = '#f3efe4', CORAL = '#ff5a6e';
const outline = (glow: string) => `0 0 28px ${glow}, 0 0 4px #000, 3px 3px 0 #02050c, -3px 3px 0 #02050c, 3px -3px 0 #02050c, -3px -3px 0 #02050c`;

function Label({ t, at, until, text, y, color = GOLD, size = 130, children }: { t: number; at: number; until: number; text: string; y: number; color?: string; size?: number; children?: React.ReactNode }) {
  if (t < at - 0.05 || t > until) return null;
  const k = easeOutBack(prog(t, at - 0.05, at + 0.3)), out = clamp((until - t) / 0.2);
  return (
    <div style={{ position: 'absolute', top: `${y * 100}%`, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) scale(${0.75 + 0.25 * k})`, opacity: clamp(k) * out }}>
      <div style={{ position: 'relative', fontFamily: TITLE, fontWeight: 700, fontSize: size, color, letterSpacing: 4, textShadow: outline(color), whiteSpace: 'nowrap' }}>{text}{children}</div>
    </div>
  );
}

function Captions({ t }: { t: number }) {
  const ws = (words as { words: { word: string; start: number; end: number }[] }).words;
  let i = -1; for (let k = ws.length - 1; k >= 0; k--) if (t >= ws[k].start - 0.05) { if (t <= ws[k].end + 0.35) i = k; break; }
  if (i < 0) return null;
  const st = Math.floor(i / 4) * 4, group = ws.slice(st, st + 4), chars = group.reduce((n, w) => n + w.word.length, 0), fs = chars > 22 ? 52 : chars > 18 ? 60 : 70;
  return (
    <div style={{ position: 'absolute', top: '79%', left: 40, right: 40, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 18, transform: 'translateY(-50%)' }}>
      {group.map((w, k) => { const cur = st + k === i, pop = cur ? 1 + 0.08 * easeOut(prog(t, w.start, w.start + 0.12)) : 1;
        return <span key={k} style={{ fontFamily: TITLE, fontWeight: 700, fontSize: fs, color: cur ? GOLD : '#ffffff', transform: `scale(${pop})`, textShadow: '0 0 6px #000, 4px 4px 0 #000, -4px 4px 0 #000, 4px -4px 0 #000, -4px -4px 0 #000' }}>{w.word.toUpperCase()}</span>; })}
    </div>
  );
}

function Bar({ t, at, y, label, value, frac, color }: { t: number; at: number; y: number; label: string; value: string; frac: number; color: string }) {
  if (t < at - 0.05) return null;
  const k = easeOut(prog(t, at, at + 0.7)), a = clamp(prog(t, at - 0.05, at + 0.25));
  return (
    <div style={{ position: 'absolute', top: `${y * 100}%`, left: 90, right: 90, opacity: a }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: UI, fontWeight: 900, fontSize: 40, color: CREAM, letterSpacing: 2, textShadow: '0 0 6px #000' }}><span>{label}</span><span style={{ color, fontSize: 64, fontFamily: TITLE }}>{value}</span></div>
      <div style={{ marginTop: 12, height: 34, borderRadius: 17, background: 'rgba(255,255,255,.12)', overflow: 'hidden' }}><div style={{ width: `${Math.max(1.2, frac * 100 * k)}%`, height: '100%', borderRadius: 17, background: color, boxShadow: `0 0 24px ${color}` }} /></div>
    </div>
  );
}

export const Overlay: React.FC<{ t: number; scene: SceneId }> = ({ t, scene }) => {
  const frame = useCurrentFrame();
  const dip = CUTS.reduce<number>((m, c) => Math.max(m, 1 - Math.abs(t - c) / 0.12), 0);
  const fireFlash = t >= W.fired ? Math.max(0, 1 - (t - W.fired) / 0.35) : 0;
  const seizure = scene === 'G' && t > W.fired ? 0.08 + 0.12 * prog(t, W.genius2, W.seizure + 0.4) : scene === 'H' ? 0.16 : 0;
  const billions = Math.round(lerp(0, 86, easeOut(prog(t, W.eightySix, W.eightySix + 0.8))));
  const endK = easeOut(prog(t, SCENES.J[0] + 0.1, SCENES.J[0] + 0.6));
  return (
    <AbsoluteFill>
      {/* labels synced to the words */}
      <Label t={t} at={W.hundred} until={3.75} text="100%?" y={0.15} size={190} />
      <Label t={t} at={W.genius} until={SCENES.A[1]} text="GENIUS?" y={0.27} color={CREAM} size={120} />
      <Label t={t} at={W.already + 0.1} until={SCENES.B[1]} text="YOU ALREADY" y={0.12} color={CREAM} size={110} />
      <Label t={t} at={W.almostAll} until={SCENES.B[1]} text="USE ALMOST ALL" y={0.2} color={CYAN} size={100} />
      <Label t={t} at={W.myth} until={SCENES.C[1]} text="10% = MYTH" y={0.14} color={CORAL} size={120} />
      <Label t={t} at={W.scans} until={SCENES.D1[1]} text="BRAIN SCAN" y={0.14} color={CYAN} size={110} />
      <Label t={t} at={W.day} until={SCENES.D2[1]} text="ACTIVE ALL DAY" y={0.12} color={GOLD} size={100} />
      <Label t={t} at={W.sleep} until={SCENES.D3[1]} text="EVEN ASLEEP" y={0.13} color="#9fb0ff" size={110} />
      <Label t={t} at={W.eightySix} until={SCENES.E2[1]} text={`${billions} BILLION`} y={0.14} size={140} />
      <Label t={t} at={W.neurons} until={SCENES.E2[1]} text="NEURONS" y={0.22} color={CYAN} size={110} />
      {scene === 'F' && <>
        <Bar t={t} at={W.two} y={0.05} label="BODY WEIGHT" value="2%" frac={0.02} color={CYAN} />
        <Bar t={t} at={W.twenty} y={0.14} label="ENERGY USE" value="~20%" frac={0.2} color={GOLD} />
      </>}
      <Label t={t} at={W.every} until={W.genius2 - 0.1} text="ALL AT ONCE?" y={0.15} color={CREAM} size={120} />
      <Label t={t} at={W.genius2} until={W.seizure - 0.05} text="NOT GENIUS" y={0.15} color={CREAM} size={120} />
      <Label t={t} at={W.seizure} until={SCENES.G[1]} text="≈ SEIZURE" y={0.15} color={CORAL} size={140} />
      <Label t={t} at={W.signal - 0.1} until={SCENES.H[1]} text="TOO MUCH SIGNAL" y={0.13} color={CREAM} size={96} />
      <Label t={t} at={W.pattern} until={SCENES.H[1]} text="NO PATTERN" y={0.21} color={CORAL} size={120} />
      <Label t={t} at={W.power} until={W.which - 0.1} text="REAL POWER" y={0.15} size={130} />
      <Label t={t} at={W.which} until={SCENES.I[1]} text="WHICH PARTS" y={0.13} color={CREAM} size={110} />
      <Label t={t} at={W.when} until={SCENES.I[1]} text="AND WHEN" y={0.21} size={130} />

      {/* end card */}
      {scene === 'J' && <div style={{ position: 'absolute', top: '13%', left: 0, right: 0, textAlign: 'center', opacity: endK, transform: `scale(${0.85 + 0.15 * endK})` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 150, color: GOLD, letterSpacing: 6, textShadow: outline(GOLD) }}>FOLLOW</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 80, color: CREAM, letterSpacing: 4, textShadow: outline(CYAN) }}>FOR MORE WHAT-IFS</div>
        <div style={{ display: 'inline-block', marginTop: 40, padding: '18px 54px', borderRadius: 60, background: '#e0302a', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 48, transform: `scale(${easeOutBack(prog(t, SCENES.J[0] + 0.5, SCENES.J[0] + 1.0))})` }}>Subscribe</div>
      </div>}

      {scene !== 'J' && <Captions t={t} />}

      {/* seizure static / grain / vignette / flashes */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.07 + seizure, mixBlendMode: 'screen' }}>
        <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 97} /></filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.7) 100%)' }} />
      <AbsoluteFill style={{ background: '#fff', opacity: fireFlash * 0.9 }} />
      <AbsoluteFill style={{ background: '#000', opacity: Math.max(dip * 0.85, 1 - prog(t, 0, 0.4), prog(t, SCENES.J[1] - 0.7, SCENES.J[1])) }} />
    </AbsoluteFill>
  );
};
