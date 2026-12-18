// shots/01_open.js — the legend: 1637, a house for a bulb, the "collapse", the title, the MYTH? stamp.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, glow, alpha, shade, text, shake, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { canal, tavern, gable, tulip, bulb, coin } from '../sets/dutch.js';
import { wt, pop, label } from '../sets/_fx.js';
import { MERCHANT, BUYER, HISTORIAN } from '../cast.js';

const INK = { top: 'none' };

// s001 — "In 1637,"  canal street at dusk
registerShot('s001', { draw(g, t, info) {
  const cam = { z: 1.0 + 0.06 * ease.inOut(t / info.dur), x: -20 * t }, ui = S().ui;
  const { GY, M } = canal(g, t, cam);
  layer(g, cam, 1, (g) => { for (let i = 0; i < 3; i++) drawFigure(g, { x: E.W / 2 - 300 + i * 260 + t * 60, y: GY, s: 1.2, facing: 1, outfit: i === 1 ? MERCHANT : INK, pose: walkPose(t * 6 + i * 2), expr: 'neutral', rim: { color: M.rim, dir: [1, -0.5], w: 3 } }); });
  FX.dust(g, t, { count: 24, color: '#ffe2b0', a: 0.3 });
  label(g, '1637', E.H * 0.17, pop(t, wt('1637', info.shot.start, 0.2)), ui.gold, V(200, 230));
} });

// s002 — "people supposedly traded their houses for a single flower bulb."
registerShot('s002', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tH = wt('houses', g0, 1.67), tB = wt('bulb', g0, 3.41), cam = { z: 1.15 + 0.05 * t, x: 0 };
  const { GY, M } = canal(g, t, cam);
  const mx = E.W / 2 - 220, bx = E.W / 2 + 220, hy = GY - 330;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: mx, y: GY, s: 2.0, facing: 1, outfit: MERCHANT, pose: breathe(POSES.holdFront, t), expr: 'smirk', rim: { color: M.rim, dir: [1, -0.5], w: 5 } });
    drawFigure(g, { x: bx, y: GY, s: 2.0, facing: -1, outfit: BUYER, pose: breathe(POSES.holdFront, t, 1, 2), expr: t < tB ? 'happy' : 'awe', rim: { color: M.rim, dir: [-1, -0.5], w: 5 } });
    const kh = ease.inOut(prog(t, tH - 0.4, tH + 0.5)), hx = lerp(bx - 80, mx + 80, kh), hyy = hy - Math.sin(Math.PI * kh) * 140;          // a little house goes one way...
    if (t > tH - 0.6) { glow(g, hx, hyy - 30, 110, ui.cream, 0.3); gable(g, hx, hyy + 30, 80, 100, shade(M.wall, 0.15), M.practical, true); }
    const kb = ease.inOut(prog(t, tB - 0.5, tB + 0.3)), bxx = lerp(mx + 80, bx - 80, kb), byy = hy - 20 - Math.sin(Math.PI * kb) * 140;    // ...a single bulb goes the other
    if (t > tB - 0.7) bulb(g, bxx, byy, 1.1, 1);
  });
  label(g, 'A HOUSE?', E.H * 0.12, pop(t, tH), ui.cream, V(130, 140));
  label(g, 'FOR ONE BULB?', E.H * 0.2, pop(t, tB), ui.gold, V(120, 130));
} });

// s003 — "Then the whole Dutch economy collapsed."  a tower of coins topples
registerShot('s003', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tC = wt('collapsed', g0, 2.07), sh = t > tC ? shake(t, 10 * (1 - prog(t, tC, tC + 0.8)), 30) : [0, 0];
  const cam = { z: 1.12, x: sh[0], y: sh[1] }, { GY, M } = canal(g, t, cam, { mood: 'storm' });
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - 300, y: GY, s: 1.9, facing: 1, outfit: MERCHANT, pose: breathe(posesAt(t, [[0, POSES.stand], [tC - 0.1, POSES.handsOnHead]]), t), expr: t < tC ? 'worried' : 'shocked', rim: { color: M.rim, dir: [1, -0.5], w: 5 } });
    const rd = rng(3), cx = E.W / 2 + 120;
    for (let i = 0; i < 16; i++) { const y0 = GY - 20 - i * 26, fall = clamp((t - tC - i * 0.02) / 0.7), dir = rd() > 0.5 ? 1 : -1, dx = fall * dir * (60 + rd() * 220), dy = fall * fall * (GY - 20 - y0) ;
      coin(g, cx + dx + (fall > 0 ? 0 : Math.sin(t * 3 + i) * 3 * prog(t, tC - 1, tC)), y0 + dy, 70); }
  });
  label(g, 'COLLAPSE?', E.H * 0.16, pop(t, tC), ui.accent, V(150, 160));
} });

// s004 — "It's the most famous financial craze in history."  title card
registerShot('s004', { draw(g, t, info) {
  const M = mood('golden');
  blurLayer(g, 10, (g) => canal(g, t, { z: 1.2 }, { mood: 'golden' })); veil(g, '#140a06', 0.35);
  tulip(g, E.W / 2, E.H * 0.78, 2.6 * ease.out(prog(t, 0.2, 0.9)), true);
  glow(g, E.W / 2, E.H * 0.6, 400, M.key, 0.3);
  UI.titleCard(g, t, { lines: ['THE MOST FAMOUS CRAZE', 'TULIP MANIA'], dur: info.dur, y: E.H * 0.25 });
} });

// s005 — "But historians say most of the story is a myth."  the legend gets stamped MYTH?
registerShot('s005', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tM = wt('myth', g0, 2.43), cam = { z: 1.08 + 0.04 * t };
  const { GY, M } = tavern(g, t, cam, { shelves: true });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 + 260, y: GY, s: 2.0, facing: -1, outfit: HISTORIAN, pose: breathe(POSES.holdFront, t), expr: t < tM ? 'thinking' : 'smirk', prop: 'paper', rim: { color: M.rim, dir: [-1, -0.5], w: 5 } }));
  const px = E.W / 2 - 110, py = E.H * 0.36, pw = 520, ph = 640;                                  // the legend, written on parchment
  g.save(); g.translate(px, py); g.rotate(-0.04); rr(g, -pw / 2, -ph / 2, pw, ph, 14); g.fillStyle = '#efe2c4'; g.fill();
  text(g, 'THE TULIP CRASH', 0, -ph / 2 + 70, { size: 46, color: '#5a3a22', weight: 900 });
  for (let i = 0; i < 9; i++) seg(g, [[-pw / 2 + 50, -ph / 2 + 150 + i * 48], [pw / 2 - 50 - (i % 3) * 40, -ph / 2 + 150 + i * 48]], 8, 'rgba(90,58,34,.45)');
  const k = prog(t, tM - 0.12, tM + 0.05), sc = lerp(2.4, 1, ease.out(k));
  if (k > 0) { g.save(); g.rotate(-0.22); g.scale(sc, sc); g.globalAlpha = clamp(k * 1.5); rr(g, -190, -70, 380, 140, 14); g.strokeStyle = ui.accent; g.lineWidth = 12; g.stroke();
    text(g, 'MYTH?', 0, 4, { size: 110, color: ui.accent, weight: 900, spacing: 6 }); g.restore(); }
  g.restore();
  if (t > tM && t < tM + 0.4) FX.rings(g, px, py, t - tM, { count: 2, r0: 120, r1: 420, speed: 2.5, color: ui.accent, a: 0.6 });
} });
