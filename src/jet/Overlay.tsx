// Overlay.tsx — 2D layer for the jet engine video: step badges, stat callouts, word-pop captions, transitions, end card.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Fredoka';
import { loadFont as loadNunito } from '@remotion/google-fonts/Nunito';
import { SceneId, Word, W, WORDS, CUTS, SCENES, prog, clamp, easeOutBack, easeOut, lerp } from './timeline';

const { fontFamily: TITLE } = loadFont('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: UI } = loadNunito('normal', { weights: ['900'], subsets: ['latin'] });
const GOLD = '#ffc552', CYAN = '#7fe8ff', CREAM = '#f3efe4', FIRE = '#ff7a2e';
const outline = (glow: string) => `0 0 28px ${glow}, 0 0 4px #000, 3px 3px 0 #02050c, -3px 3px 0 #02050c, 3px -3px 0 #02050c, -3px -3px 0 #02050c`;

function Pop({ t, at, until, x = 0.5, y, children, align = 'center' }: { t: number; at: number; until: number; x?: number; y: number; children: React.ReactNode; align?: 'center' | 'left' }) {
  if (t < at - 0.05 || t > until) return null;
  const k = easeOutBack(prog(t, at - 0.05, at + 0.3)), out = clamp((until - t) / 0.2);
  return (
    <div style={{ position: 'absolute', top: `${y * 100}%`, left: `${x * 100}%`, transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%) scale(${0.75 + 0.25 * k})`, transformOrigin: align === 'center' ? 'center' : 'left center', opacity: clamp(k) * out, whiteSpace: 'nowrap' }}>
      {children}
    </div>
  );
}
const Big = ({ text, color = GOLD, size = 110 }: { text: string; color?: string; size?: number }) => (
  <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: size, color, letterSpacing: 4, textShadow: outline(color) }}>{text}</div>
);

function StepBadge({ t, n, word, color, at, until }: { t: number; n: number; word: string; color: string; at: number; until: number }) {
  return (
    <Pop t={t} at={at} until={until} y={0.085}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <div style={{ width: 110, height: 110, borderRadius: 55, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: TITLE, fontWeight: 700, fontSize: 72, color: '#08101c', boxShadow: `0 0 30px ${color}` }}>{n}</div>
        <Big text={word} color={color} size={120} />
      </div>
    </Pop>
  );
}

function Stat({ t, at, until, value, label, color }: { t: number; at: number; until: number; value: string; label: string; color: string }) {
  return (
    <Pop t={t} at={at} until={until} y={0.18}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 100, color, textShadow: outline(color), lineHeight: 1 }}>{value}</div>
        <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 40, color: CREAM, letterSpacing: 3, textShadow: '0 0 8px #000, 2px 2px 0 #000' }}>{label}</div>
      </div>
    </Pop>
  );
}

// caption groups: within one sentence, at most 4 words / 18 characters so a group fits one line at 1080 px
const CHUNKS: Word[][] = [];
for (const w of WORDS) {
  const last = CHUNKS[CHUNKS.length - 1];
  const len = last ? last.reduce((n, x) => n + x.word.length + 1, 0) + w.word.length : 0;
  if (!last || last[0].line !== w.line || last.length >= 4 || len > 18) CHUNKS.push([w]); else last.push(w);
}

function Captions({ t }: { t: number }) {
  let i = -1; for (let k = WORDS.length - 1; k >= 0; k--) if (t >= WORDS[k].start - 0.05) { if (t <= WORDS[k].end + 0.35) i = k; break; }
  if (i < 0) return null;
  const group = CHUNKS.find((c) => c.includes(WORDS[i]))!, st = WORDS.indexOf(group[0]);
  return (
    <div style={{ position: 'absolute', top: '76%', left: 50, right: 50, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 18, transform: 'translateY(-50%)' }}>
      {group.map((w, k) => {
        const cur = st + k === i, pop = cur ? 1 + 0.08 * easeOut(prog(t, w.start, w.start + 0.12)) : 1;
        return <span key={k} style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 76, color: cur ? GOLD : '#ffffff', transform: `scale(${pop})`, textShadow: '0 0 6px #000, 4px 4px 0 #000, -4px 4px 0 #000, 4px -4px 0 #000, -4px -4px 0 #000' }}>{w.word.toUpperCase()}</span>;
      })}
    </div>
  );
}

export const Overlay: React.FC<{ t: number; scene: SceneId }> = ({ t, scene }) => {
  const frame = useCurrentFrame();
  const dip = CUTS.filter((c) => c !== SCENES.B[0] && c !== SCENES.C[0]).reduce<number>((m, c) => Math.max(m, 1 - Math.abs(t - c) / 0.12), 0);
  const pressure = Math.round(lerp(1, 40, easeOut(prog(t, W.forty - 0.6, W.forty + 0.6))));
  const temp = Math.round(lerp(20, 1500, easeOut(prog(t, W.fuel + 0.8, W.lava + 0.3))) / 10) * 10;
  const endK = easeOut(prog(t, SCENES.H[0] + 0.6, SCENES.H[0] + 1.2));
  const B = SCENES.B[1];
  return (
    <AbsoluteFill>
      {/* A — the question */}
      <Pop t={t} at={0.3} until={SCENES.A[1]} y={0.1}><Big text="HOW DOES A" color={CREAM} size={100} /></Pop>
      <Pop t={t} at={0.55} until={SCENES.A[1]} y={0.17}><Big text="JET ENGINE WORK?" color={CREAM} size={100} /></Pop>
      <Pop t={t} at={W.ton400} until={SCENES.A[1]} y={0.26}><Big text="400 TONS → SKY" color={GOLD} size={84} /></Pop>

      {/* B — four steps, each next to its section of the upright engine */}
      <Pop t={t} at={W.suck} until={B} x={0.76} y={0.15}><Big text="SUCK" color={CYAN} size={74} /></Pop>
      <Pop t={t} at={W.squeeze} until={B} x={0.76} y={0.35}><Big text="SQUEEZE" color="#a8d8ff" size={74} /></Pop>
      <Pop t={t} at={W.bang} until={B} x={0.76} y={0.5}><Big text="BANG" color={FIRE} size={74} /></Pop>
      <Pop t={t} at={W.blow} until={B} x={0.76} y={0.66}><Big text="BLOW" color={GOLD} size={74} /></Pop>

      {/* C..F — the steps */}
      <StepBadge t={t} n={1} word="SUCK" color={CYAN} at={SCENES.C[0] + 0.3} until={SCENES.C[1]} />
      <Stat t={t} at={W.ton} until={SCENES.C[1]} value="1+ TON" label="OF AIR EVERY SECOND" color={CYAN} />
      <StepBadge t={t} n={2} word="SQUEEZE" color="#a8d8ff" at={SCENES.D[0] + 0.3} until={SCENES.D[1]} />
      <Stat t={t} at={W.forty - 0.6} until={SCENES.D[1]} value={`×${pressure}`} label="PRESSURE" color="#a8d8ff" />
      <StepBadge t={t} n={3} word="BANG" color={FIRE} at={SCENES.E[0] + 0.3} until={SCENES.E[1]} />
      <Stat t={t} at={W.fuel + 0.6} until={SCENES.E[1]} value={`${temp.toLocaleString('en-US')}°C+`} label="HOTTER THAN LAVA" color={FIRE} />
      <StepBadge t={t} n={4} word="BLOW" color={GOLD} at={SCENES.F[0] + 0.3} until={SCENES.F[1]} />
      <Pop t={t} at={W.drives - 0.2} until={W.blasts - 0.1} y={0.18}><Big text="TURBINE → FAN" color={GOLD} size={84} /></Pop>
      <Pop t={t} at={W.drives + 0.2} until={W.blasts - 0.1} y={0.24}><div style={{ fontFamily: UI, fontWeight: 900, fontSize: 40, color: CREAM, letterSpacing: 3, textShadow: '0 0 8px #000, 2px 2px 0 #000' }}>VIA THE SHAFT</div></Pop>
      <Pop t={t} at={W.blasts} until={SCENES.F[1]} y={0.19}><Big text="↑ THRUST ↑" color={GOLD} size={110} /></Pop>

      {/* G — bypass twist */}
      <Pop t={t} at={W.twist} until={SCENES.G[1]} y={0.07}><Big text="THE TWIST" color={CREAM} size={90} /></Pop>
      <Pop t={t} at={W.most} until={SCENES.G[1]} y={0.15}><Big text="~80% OF THRUST" color={CYAN} size={96} /></Pop>
      <Pop t={t} at={W.cold} until={SCENES.G[1]} y={0.22}><Big text="= COLD BYPASS AIR" color={CYAN} size={66} /></Pop>

      {/* end card */}
      {scene === 'H' && <div style={{ position: 'absolute', top: '12%', left: 0, right: 0, textAlign: 'center', opacity: endK, transform: `scale(${0.85 + 0.15 * endK})` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 160, color: GOLD, letterSpacing: 6, textShadow: outline(GOLD) }}>FOLLOW</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 64, color: CREAM, letterSpacing: 3, textShadow: outline(CYAN) }}>FOR MORE HOW IT WORKS</div>
        <div style={{ display: 'inline-block', marginTop: 30, padding: '16px 50px', borderRadius: 60, background: '#e0302a', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 48, transform: `scale(${easeOutBack(prog(t, SCENES.H[0] + 1.0, SCENES.H[0] + 1.5))})` }}>Subscribe</div>
      </div>}

      {scene !== 'H' && <Captions t={t} />}

      {/* grain / vignette / cut dips / fades */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.06, mixBlendMode: 'screen' }}>
        <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 97} /></filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.65) 100%)' }} />
      <AbsoluteFill style={{ background: '#000', opacity: Math.max(dip * 0.6, 1 - prog(t, 0, 0.4), prog(t, SCENES.H[1] - 0.7, SCENES.H[1])) }} />
    </AbsoluteFill>
  );
};
