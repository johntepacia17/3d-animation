// shots/02_tests.js — the memory tests: the top-hat man's monocle, the bear-book spelling, "Why?"
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, glow, alpha, shade, text } from '/engine/core.js';
import { drawFigure, POSES, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { gent, monocle, bearBook, check, cross } from '../sets/mem.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, WITNESS_A, WITNESS_B } from '../cast.js';

const INK = { top: 'none' };
const gentBg = (g, t) => { blurLayer(g, 14, (g) => room(g, t, { z: 1.3 }, { mood: 'interiorWarm' })); veil(g, '#140a10', 0.4); };

// s006 — "Does the Monopoly man wear a monocle?"  the top-hat gentleman; a dashed monocle appears
registerShot('s006', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tM = wt('monocle', g0, 1.63), z = 1 + 0.04 * t, cx = E.W / 2, cy = E.H * 0.5, r = 260 * z;
  gentBg(g, t); glow(g, cx, cy - 100, 600, '#ffb38a', 0.18);
  gent(g, cx, cy, r, { expr: 'smile', talk: false });
  monocle(g, cx, cy, r, pop(t, tM), true);
  const kq = pop(t, tM + 0.1); if (kq > 0) text(g, '?', cx + r * 1.1, cy - r * 0.5, { size: 220 * kq, color: ui.gold, glow: 30, glowColor: alpha(ui.gold, 0.7), weight: 900 });
  label(g, 'MONOCLE?', E.H * 0.11, pop(t, tM), ui.gold, V(150, 160));
} });

// s007 — "Many people say yes."  a row of people, each says YES
registerShot('s007', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tY = wt('yes', g0, 0.87), cam = { z: 1.06 + 0.03 * t };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  const people = [INK, WITNESS_A, YOU, WITNESS_B, INK];
  layer(g, cam, 1, (g) => people.forEach((o, i) => {
    const x = E.W / 2 + (i - 2) * 215, st = 0.1 + i * 0.16, up = t > st + 0.2;
    drawFigure(g, { x, y: GY, s: 1.55, facing: i < 2 ? 1 : -1, outfit: o, pose: breathe(up ? POSES.pointUp : POSES.stand, t, 1, i), expr: up ? 'happy' : 'neutral', rim: { color: M.rim, dir: [0, -1], w: 4 }, shadow: false });
    const kb = ease.outBack(prog(t, st, st + 0.35)); if (kb > 0) { g.save(); g.translate(x + 20, GY - 520 - (i % 2) * 90); g.scale(kb, kb); UI.bubble(g, 0, 0, { w: 170, h: 90, str: 'YES' }); g.restore(); }
  }));
  label(g, 'MANY SAY YES', E.H * 0.12, pop(t, tY), ui.gold, V(130, 140));
} });

// s008 — "He never has."  the monocle is crossed out and fades
registerShot('s008', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tN = wt('never', g0, 0.29), cx = E.W / 2, cy = E.H * 0.5, r = 270;
  gentBg(g, t); glow(g, cx, cy - 100, 600, '#ffb38a', 0.18);
  gent(g, cx, cy, r, { expr: t < tN ? 'smile' : 'smirk' });
  const fade = 1 - prog(t, tN + 0.3, tN + 0.9); monocle(g, cx, cy, r, fade, true);
  cross(g, cx + r * 0.34, cy - r * 0.16, r * 0.8, ui.accent, prog(t, tN - 0.05, tN + 0.35) * (0.4 + 0.6 * fade));
  label(g, 'NEVER HAD ONE', E.H * 0.11, pop(t, tN), ui.accent, V(130, 140));
} });

// s009 — "And is it the Berenstein Bears, or the Berenstain Bears?"  two near-identical covers
registerShot('s009', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tA = wt('berenstein', g0, 1.01), tO = wt('or', g0, 1.87), tB = wt('berenstain', g0, 2.53);
  blurLayer(g, 12, (g) => room(g, t, { z: 1.25 }, { mood: 'interiorWarm' })); veil(g, '#140a10', 0.35);
  const ka = ease.outBack(prog(t, tA - 0.1, tA + 0.35)), kb = ease.outBack(prog(t, tB - 0.1, tB + 0.35)), y = E.H * 0.48;
  const sway = (k) => Math.sin(t * 2 + k) * 0.03;
  if (ka > 0) { g.save(); g.translate(E.W / 2 - 250, y); g.rotate(-0.05 + sway(0)); g.scale(ka, ka); bearBook(g, 0, 0, 420, 'BERENSTEIN', '#3a8a6a'); g.restore(); }
  if (kb > 0) { g.save(); g.translate(E.W / 2 + 250, y + 40); g.rotate(0.05 + sway(1)); g.scale(kb, kb); bearBook(g, 0, 0, 420, 'BERENSTAIN', '#3a8a6a'); g.restore(); }
  label(g, 'WHICH ONE?', E.H * 0.12, pop(t, tO), ui.gold, V(140, 150));
} });

// s010 — "It's Berenstain."  the right one wins
registerShot('s010', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tB = wt('berenstain', g0, 0.34), y = E.H * 0.48, k = ease.inOut(prog(t, tB - 0.1, tB + 0.4));
  blurLayer(g, 12, (g) => room(g, t, { z: 1.25 }, { mood: 'interiorWarm' })); veil(g, '#140a10', 0.35);
  g.save(); g.globalAlpha *= 1 - 0.65 * k; g.translate(lerp(E.W / 2 - 250, E.W / 2 - 330, k), y); g.rotate(-0.05); g.scale(1 - 0.3 * k, 1 - 0.3 * k); bearBook(g, 0, 0, 420, 'BERENSTEIN', '#3a8a6a'); cross(g, 0, 0, 300, ui.accent, prog(t, tB, tB + 0.4)); g.restore();
  glow(g, lerp(E.W / 2 + 250, E.W / 2 + 140, k), y, 460, ui.gold, 0.35 * k);
  g.save(); g.translate(lerp(E.W / 2 + 250, E.W / 2 + 140, k), y + 40 * (1 - k)); g.scale(1 + 0.15 * k, 1 + 0.15 * k); bearBook(g, 0, 0, 420, 'BERENSTAIN', '#3a8a6a', { highlight: k }); g.restore();
  check(g, E.W / 2 + 340, E.H * 0.73, 160, '#5ad08a', prog(t, tB + 0.1, tB + 0.45));
  label(g, 'BERENSTAIN', E.H * 0.12, pop(t, tB), ui.gold, V(140, 150));
  if (t > tB && t < tB + 0.5) FX.sparkle(g, E.W / 2 + 340, E.H * 0.3, 60, ui.gold, 1 - prog(t, tB, tB + 0.5));
} });

// s011 — "Why?"  you, close up, confused
registerShot('s011', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tW = wt('why', g0, 0.13);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.4 }, { mood: 'interiorCool' })); veil(g, '#100812', 0.35);
  bigFace(g, E.W / 2, E.H * 0.52, 300 * (1 + 0.05 * t), { outfit: YOU, expr: 'confused', rimColor: '#ffb38a', rimSide: -1, look: [0.4, -0.5] });
  label(g, 'WHY?', E.H * 0.16, pop(t, tW), ui.gold, V(200, 220));
} });
