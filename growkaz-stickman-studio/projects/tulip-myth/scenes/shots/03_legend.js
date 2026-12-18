// shots/03_legend.js — where the story came from (pamphlets, the 1841 book, a snowballing legend), why we believe it, ask for evidence, end screen.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, glow, alpha, shade, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { tavern, tulip, book, coin } from '../sets/dutch.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, MERCHANT, CAST } from '../cast.js';

const INK = { top: 'none' };
function magnifier(g, x, y, r, a = 1) { g.save(); g.globalAlpha *= a; ring(g, x, y, r, r * 0.16, '#3a2a1a'); circle(g, x, y, r * 0.92, 'rgba(200,230,255,.18)'); seg(g, [[x + r * 0.7, y + r * 0.7], [x + r * 1.6, y + r * 1.6]], r * 0.22, '#3a2a1a'); g.restore(); }

// s013 — "So where did the story come from?"  you, on the sofa, with the legend in a storybook
registerShot('s013', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.06 + 0.04 * t, x: -60 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 300, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: breathe(POSES.think, t), expr: 'thinking', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false }));
  const k = ease.outBack(prog(t, 0.1, 0.6)), bx = E.W / 2 + 160, by = E.H * 0.42 + Math.sin(t * 2) * 10;
  g.save(); g.translate(bx, by); g.scale(k, k); book(g, 0, 0, 300, 380, '#7a2a3a', false); tulip(g, 0, 110, 0.75, true); g.restore();
  const kq = pop(t, wt('where', g0, 0.39)); if (kq > 0) text(g, '?', bx + 170, by - 200, { size: 160 * kq, color: ui.gold, glow: 26, glowColor: alpha(ui.gold, 0.7), weight: 900 });
  label(g, 'WHERE DID IT COME FROM?', E.H * 0.13, pop(t, wt('story', g0, 1.07)), ui.cream, V(90, 100));
} });

// s014 — "Moralizing pamphlets at the time, and a hugely popular book in 1841,"  the printing press
registerShot('s014', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tP = wt('pamphlets', g0, 0.54), tB = wt('book', g0, 3.18), t18 = wt('1841', g0, 3.68), cam = { z: 1.06 + 0.04 * t };
  const { GY, M } = tavern(g, t, cam), cx = E.W / 2 + 80;
  layer(g, cam, 1, (g) => {
    const press = 0.5 + 0.5 * Math.sin(t * 5), pl = GY - 420 + press * 60;
    for (const dx of [-170, 170]) seg(g, [[cx + dx, GY], [cx + dx, GY - 760]], 30, '#4a3020');
    seg(g, [[cx - 200, GY - 760], [cx + 200, GY - 760]], 36, '#4a3020'); seg(g, [[cx, GY - 742], [cx, pl]], 18, '#2a1a10'); seg(g, [[cx - 90, GY - 640], [cx + 90, GY - 620]], 10, '#2a1a10');
    rr(g, cx - 150, pl, 300, 40, 6); g.fillStyle = '#3a2a1a'; g.fill(); rr(g, cx - 160, GY - 330, 320, 30, 6); g.fillStyle = '#5a4030'; g.fill(); rr(g, cx - 120, GY - 348, 240, 18, 3); g.fillStyle = '#efe2c4'; g.fill();
    drawFigure(g, { x: cx - 300, y: GY, s: 1.9, facing: 1, outfit: INK, pose: breathe(POSES.reach, t), expr: 'determined', rim: { color: M.rim, dir: [1, -0.5], w: 4 } });
    const rd = rng(7); for (let i = 0; i < 9; i++) { const st = tP + i * 0.3, k = prog(t, st, st + 1.4); if (k <= 0 || k >= 1) continue; const x = cx + 60 + k * (300 + rd() * 200), y = GY - 360 - Math.sin(Math.PI * k) * (260 + rd() * 200);
      g.save(); g.translate(x, y); g.rotate(k * 4 + i); rr(g, -50, -35, 100, 70, 4); g.fillStyle = '#efe2c4'; g.fill(); seg(g, [[-35, -12], [35, -12]], 5, 'rgba(90,58,34,.5)'); seg(g, [[-35, 6], [25, 6]], 5, 'rgba(90,58,34,.5)'); g.restore(); }
    const kb = ease.outBack(prog(t, tB - 0.1, tB + 0.4)); if (kb > 0) { glow(g, cx, GY - 540, 260 * kb, ui.gold, 0.45); g.save(); g.translate(cx, GY - 540); g.scale(kb, kb); book(g, 0, 0, 220, 290, '#2a4a5a', true); g.restore(); }
  });
  label(g, 'PAMPHLETS', E.H * 0.11, pop(t, tP), ui.cream, V(140, 150));
  label(g, 'AN 1841 BOOK', E.H * 0.19, pop(t, t18), ui.gold, V(130, 140));
  FX.dust(g, t, { count: 30, color: '#ffe2b0', a: 0.35 });
} });

// s015 — "turned a small trading frenzy into a warning for the ages."  the story snowballs downhill
registerShot('s015', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, M = mood('dusk'), k = ease.in(prog(t, 0.2, info.dur - 0.3));
  g.fillStyle = (() => { const gr = g.createLinearGradient(0, 0, 0, E.H); M.sky.forEach((c, i) => gr.addColorStop(i / (M.sky.length - 1), c)); return gr; })(); g.fillRect(0, 0, E.W, E.H);
  FX.hills(g, { y: E.H * 0.55, amp: 120, color: shade(M.wall, -0.2), seed: 4 });
  poly(g, [[-50, E.H * 0.34], [E.W + 50, E.H * 0.72], [E.W + 50, E.H + 50], [-50, E.H + 50]], shade(M.floor, 0.1));
  seg(g, [[-50, E.H * 0.34], [E.W + 50, E.H * 0.72]], 10, alpha('#ffffff', 0.5));
  const x = lerp(90, E.W - 220, k), r = lerp(26, 210, k), y = lerp(E.H * 0.34, E.H * 0.72, (x + 50) / (E.W + 100)) - r;
  g.save(); g.translate(x, y); g.rotate(t * 5); circle(g, 0, 0, r, '#f4f0e6'); ring(g, 0, 0, r, 6, 'rgba(0,0,0,.15)'); for (let i = 0; i < 5; i++) circle(g, Math.cos(i * 1.3) * r * 0.55, Math.sin(i * 1.3) * r * 0.55, r * 0.12, 'rgba(0,0,0,.08)'); g.restore();
  tulip(g, x, y + r * 0.35, r / 230, true);
  label(g, 'A SMALL FRENZY', E.H * 0.11, pop(t, wt('small', g0, 0.87)), ui.cream, V(120, 130));
  label(g, 'A WARNING FOR THE AGES', E.H * 0.19, pop(t, wt('warning', g0, 2.69)), ui.accent, V(90, 100));
} });

// s016 — "Why do we still believe it?"
registerShot('s016', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.12 + 0.04 * t, x: -100 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 300, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: breathe(POSES.shrug, t), expr: 'confused', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false }));
  label(g, 'WHY DO WE BELIEVE IT?', E.H * 0.15, pop(t, wt('why', g0, 0.11)), ui.gold, V(100, 110));
} });

// s017 — "Because a story where greed gets punished feels satisfying."  a little morality play on a stage
registerShot('s017', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tG = wt('greed', g0, 1.21), tP = wt('punished', g0, 1.87), tS = wt('satisfying', g0, 2.83), cam = { z: 1.04 + 0.03 * t };
  const { GY, M } = tavern(g, t, cam), fall = ease.in(prog(t, tP - 0.1, tP + 0.4));
  layer(g, cam, 1, (g) => {
    rr(g, -100, GY - 70, E.W + 200, 70, 6); g.fillStyle = '#5a3a22'; g.fill(); FX.pool(g, E.W / 2, GY - 60, 360, 60, '#ffd27a', 0.4); FX.lightCone(g, E.W / 2, 0, { angle: Math.PI / 2, spread: 0.45, len: GY, color: '#ffd27a', a: 0.15 });
    drawFigure(g, { x: E.W / 2, y: GY - 70, s: 1.9, facing: 1, outfit: MERCHANT, pose: fall > 0 ? POSES.fall : breathe(POSES.holdFront, t), rot: fall * 1.3, expr: t < tG ? 'smirk' : fall > 0 ? 'shocked' : 'happy', rim: { color: '#ffd27a', dir: [0, -1], w: 5 } });
    const bagX = E.W / 2 + 80 + fall * 220, bagY = GY - 380 + fall * 280; circle(g, bagX, bagY, 46, '#c9954a'); seg(g, [[bagX - 20, bagY - 44], [bagX + 20, bagY - 44]], 10, '#8a5a24');
    if (fall > 0.3) for (let i = 0; i < 6; i++) coin(g, bagX + (i - 2.5) * 50 * fall, GY - 80 - Math.abs(Math.sin(i + t * 4)) * 30 * (1 - prog(t, tP + 0.4, tP + 1.2)), 22);
    for (let i = 0; i < 6; i++) { const hx = 80 + i * 190, clap = t > tS && Math.sin(t * 16 + i) > 0; circle(g, hx, E.H - 120, 70, '#120a06'); if (clap) FX.sparkle(g, hx, E.H - 230, 24, ui.gold, 0.8); }
  });
  label(g, 'GREED PUNISHED', E.H * 0.11, pop(t, tG), ui.accent, V(120, 130));
  label(g, 'SATISFYING', E.H * 0.19, pop(t, tS), ui.gold, V(130, 140));
} });

// s018 — "So when you hear a bubble story, ask one question:"
registerShot('s018', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.08 + 0.03 * t, x: 20 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), x = E.W / 2 - 160;
  layer(g, cam, 1, (g) => { drawFigure(g, { x, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(POSES.point, t), expr: 'determined', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    magnifier(g, x + 230, GY - 400, 80, ease.out(prog(t, 0.3, 0.8))); });
  label(g, 'BUBBLE STORY?', E.H * 0.11, pop(t, wt('bubble', g0, 1.09)), ui.cream, V(120, 130));
  label(g, 'ASK ONE QUESTION', E.H * 0.19, pop(t, wt('question', g0, 2.67)), ui.gold, V(110, 120));
} });

// s019 — "where's the evidence?"  the magnifier over a blank page
registerShot('s019', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tE = wt('evidence', g0, 0.51);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.4 }, { mood: 'interiorWarm' })); veil(g, '#140a06', 0.45);
  const cx = E.W / 2, cy = E.H * 0.5; rr(g, cx - 330, cy - 420, 660, 840, 10); g.fillStyle = '#efe2c4'; g.fill();
  for (let i = 0; i < 7; i++) seg(g, [[cx - 260, cy - 330 + i * 60], [cx + 260 - (i % 3) * 50, cy - 330 + i * 60]], 8, 'rgba(90,58,34,.35)');
  const mx = cx - 40 + Math.sin(t * 1.5) * 60, my = cy + 140; magnifier(g, mx, my, 170);
  const k = pop(t, tE); if (k > 0) text(g, 'EVIDENCE?', mx, my, { size: 64 * k, color: ui.accent, weight: 900, spacing: 3 });
  label(g, 'WHERE\'S THE EVIDENCE?', E.H * 0.12, k, ui.gold, V(90, 100));
} });

// s020 — "Follow for more hidden history."  end screen
registerShot('s020', { draw(g, t, info) {
  const M = mood('dusk'), ui = S().ui;
  UI.endScreen(g, t, { question: 'Myth or history?', cast: CAST, moodColors: [shade(M.sky[0], -0.5), shade(M.sky[1], -0.5), shade(M.wall, -0.3)], rim: M.rim });
  const k = ease.out(prog(t, 0.3, 1.0)), cx = E.W / 2, cy = E.H * 0.6;
  glow(g, cx, cy - 150, 360, ui.gold, 0.3 * k); tulip(g, cx, cy, 1.6 * k, true);
  if (k > 0.6) { g.save(); g.translate(cx + 120, cy - 330); g.rotate(-0.2); rr(g, -120, -45, 240, 90, 10); g.strokeStyle = ui.accent; g.lineWidth = 8; g.stroke(); text(g, 'MYTH?', 0, 3, { size: 64, color: ui.accent, weight: 900 }); g.restore(); }
} });
