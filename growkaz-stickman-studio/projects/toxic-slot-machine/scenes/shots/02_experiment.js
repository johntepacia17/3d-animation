// shots/02_experiment.js — the 1950s lab, Skinner, the pigeon, the lever: reliable → random → "pressed harder".
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, wordTime, seg, circle, rr, glow, alpha, text, rng, shake } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { lab, skinnerBox } from '../sets/lab.js';
import { pulse, pulses } from '../sets/_util.js';
import { SKINNER } from '../cast.js';

const dim = (g, t, z = 1.3) => { blurLayer(g, 12, (g) => lab(g, t, { z })); veil(g, '#0a0606', 0.5); };
const boxPos = () => [E.W / 2, E.H * 0.74];

// s005 — "In the 1950s, B.F."  establishing: Skinner in his lab
registerShot('s005', { draw(g, t, info) {
  const cam = { z: 1 + 0.07 * ease.inOut(t / info.dur), x: -20 }, ui = S().ui;
  const { GY, M } = lab(g, t, cam);
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 + 30, y: GY, s: V(1.4, 1.65), facing: 1, outfit: SKINNER, pose: breathe(posesAt(t, [[0, POSES.holdFront], [0.9, POSES.think]]), t), expr: 'neutral', prop: 'paper', rim: { color: M.rim, dir: [0, -1] } });
  });
  blurLayer(g, 10, (g) => { g.fillStyle = alpha(M.practical, 0.35); rr(g, E.W - 210, E.H - 520, 170, 420, 30); g.fill(); }, cam, 1.7);
  FX.dust(g, t, { count: 36 });
  const a = ease.outBack(prog(t, 0.35, 0.8));
  text(g, '1950s', E.W / 2, E.H * 0.2, { size: V(150, 190) * (0.7 + 0.3 * a), color: ui.gold, glow: 36, glowColor: 'rgba(255,120,40,.85)', alpha: clamp(a), weight: 900, spacing: 4, stroke: 16, strokeColor: 'rgba(12,4,4,.9)' });
} });

// s006 — "Skinner trained pigeons to press a lever for food."  Skinner box cutaway: peck → food drops
registerShot('s006', { draw(g, t, info) {
  dim(g, t);
  const cam = { z: 1 + 0.07 * (t / info.dur), x: 10 }, [bx, by] = boxPos(), g0 = info.shot.start;
  const tL = (wordTime('lever', g0) ?? g0 + 1.85) - g0, tF = (wordTime('food', g0) ?? g0 + 2.37) - g0;
  const pk = pulses(t, [0.45, tL], 0.2), pd = prog(t, tF + 0.05, tF + 0.6);
  layer(g, cam, 1, (g) => skinnerBox(g, bx, by, 1.7, { t, peck: pk, lever: pulse(t, tL, 0.2), pellet: pd > 0 && pd < 1 ? pd : -1, tray: pd >= 1 ? 1 : 0 }));
  FX.dust(g, t, { count: 26 });
  const a = ease.outBack(prog(t, tF, tF + 0.35)); if (a > 0) text(g, 'FOOD', E.W / 2, E.H * 0.18, { size: V(110, 130) * (0.8 + 0.2 * a), color: S().ui.gold, glow: 28, glowColor: alpha(S().ui.gold, 0.7), alpha: clamp(a), weight: 900 });
} });

// s007 — "Then he made it random."  Skinner's giant face, floating question marks, RANDOM pops
registerShot('s007', { draw(g, t, info) {
  const M = mood('interiorWarm'), ui = S().ui, g0 = info.shot.start;
  dim(g, t, 1.5);
  const r = V(300, 340) * (1 + 0.04 * t), cy = E.H * V(0.6, 0.55);
  bigFace(g, E.W / 2, cy, r, { outfit: SKINNER, expr: t < 0.9 ? 'neutral' : 'smirk', look: [0.2, -0.1], rimColor: M.rim, rimSide: -1, blink: (t % 2.9) > 2.8 });
  const rd = rng(11), tR = (wordTime('random', g0) ?? g0 + 1.2) - g0;
  for (let i = 0; i < 9; i++) { const a0 = rd() * 6.28, rad = r * (1.1 + rd() * 0.6), sp = 0.5 + rd(), st = 0.15 + i * 0.12, a = clamp((t - st) / 0.3);
    text(g, '?', E.W / 2 + Math.cos(a0 + t * sp) * rad, cy - r * 0.3 + Math.sin(a0 + t * sp) * rad * 0.8, { size: 60 + rd() * 70, color: i % 2 ? ui.gold : ui.accent, alpha: 0.85 * a, glow: 18, glowColor: alpha(ui.gold, 0.6), weight: 900 }); }
  const a = ease.outBack(prog(t, tR, tR + 0.3)); if (a > 0) text(g, 'RANDOM', E.W / 2, E.H * 0.17, { size: V(130, 150) * (0.8 + 0.2 * a), color: ui.gold, glow: 32, glowColor: alpha(ui.gold, 0.7), alpha: clamp(a), weight: 900, spacing: 4 });
  FX.dust(g, t, { count: 24 });
} });

// s008 — "Sometimes food, sometimes nothing."  peck → food, peck → nothing
registerShot('s008', { draw(g, t, info) {
  dim(g, t);
  const cam = { z: 1.02 + 0.05 * (t / info.dur), x: -10 }, [bx, by] = boxPos(), g0 = info.shot.start, ui = S().ui;
  const tF = (wordTime('food', g0) ?? g0 + 0.47) - g0, tN = (wordTime('nothing', g0) ?? g0 + 1.73) - g0;
  const p1 = 0.2, p2 = 1.2, pd = prog(t, p1 + 0.15, p1 + 0.7), tray = t > p1 + 0.7 && t < p2 + 0.05 ? 1 : 0;
  layer(g, cam, 1, (g) => skinnerBox(g, bx, by, 1.7, { t, peck: pulses(t, [p1, p2], 0.2), lever: pulses(t, [p1, p2], 0.2), pellet: pd > 0 && pd < 1 ? pd : -1, tray }));
  FX.dust(g, t, { count: 26 });
  const aF = ease.outBack(prog(t, tF - 0.05, tF + 0.3)) * (t < tN - 0.15 ? 1 : 0);
  if (aF > 0) text(g, 'FOOD', E.W / 2, E.H * 0.18, { size: V(120, 140) * (0.8 + 0.2 * aF), color: ui.gold, glow: 28, glowColor: alpha(ui.gold, 0.7), alpha: clamp(aF), weight: 900 });
  const aN = ease.outBack(prog(t, tN - 0.05, tN + 0.3));
  if (aN > 0) { text(g, 'NOTHING', E.W / 2, E.H * 0.18, { size: V(120, 140) * (0.8 + 0.2 * aN), color: ui.accent, glow: 28, glowColor: alpha(ui.accent, 0.7), alpha: clamp(aN), weight: 900 });
    const [x0, y0] = [E.W / 2 - 280 * 1.7 + 66 * 1.7 + 50, by - 74 * 1.7]; seg(g, [[x0 - 24, y0 - 24], [x0 + 24, y0 + 24]], 9, ui.accent); seg(g, [[x0 + 24, y0 - 24], [x0 - 24, y0 + 24]], 9, ui.accent); }
} });

// s009 — "The pigeons pressed harder, and kept going even after the food stopped."  pecks accelerate, counter climbs
registerShot('s009', { draw(g, t, info) {
  dim(g, t);
  const z = 1 + 0.08 * ease.inOut(t / info.dur), [bx, by] = boxPos(), ui = S().ui;
  const times = []; let tt = 0.35, iv = 0.62; while (tt < info.dur - 0.1) { times.push(tt); tt += iv; iv = Math.max(0.11, iv * 0.86); }
  const n = times.filter((x) => x <= t).length, pk = pulses(t, times, Math.min(0.12, 0.45 * iv));
  const sh = shake(t, 3 + 10 * prog(t, 2, info.dur), 24);
  layer(g, { z, x: 10 + sh[0], y: sh[1] }, 1, (g) => skinnerBox(g, bx, by, 1.7, { t, peck: pk, lever: pk, bulb: 1 - 0.3 * Math.abs(Math.sin(t * 9)) * prog(t, 2.4, 4) }));
  FX.dust(g, t, { count: 26 });
  UI.readout(g, { label: 'PECKS', value: String(n), x: E.W / 2, y: E.H * 0.17, align: 'center', size: V(120, 150), a: ease.out(prog(t, 0.3, 0.6)) });
  text(g, 'NO FOOD', E.W / 2, E.H * 0.255, { size: V(52, 60), color: ui.accent, glow: 14, glowColor: alpha(ui.accent, 0.6), alpha: ease.out(prog(t, 1.9, 2.4)), weight: 900, spacing: 4 });
} });
