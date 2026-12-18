// shots/01_hook.js — the late text, the closed door, the title on the crumb trail, "you'll spot it everywhere".
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, glow, alpha, shade, rng } from '/engine/core.js';
import { drawFigure, POSES, breathe, walkPose, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { room } from '../sets/room.js';
import { trail, crumb } from '../sets/trail.js';
import { chatBubble } from '../sets/phone.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, THEM } from '../cast.js';

// s001 — "They text you just enough to keep you hoping."
registerShot('s001', { draw(g, t, info) {
  const cam = { z: 1.04 + 0.06 * ease.inOut(t / info.dur), x: -20 }, g0 = info.shot.start;
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' });
  const tT = wt('text', g0, 0.2), tH = wt('hoping', g0, 2.06), buzz = prog(t, tT, tT + 0.2), x = E.W / 2 - 80;
  layer(g, cam, 1, (g) => {
    glow(g, x + 70, GY - 380, 560, M.practical, 0.12 + 0.4 * buzz);
    drawFigure(g, { x, y: GY, s: 2.3, facing: 1, outfit: YOU, pose: breathe(POSES.phone, t, 1, 1), expr: t < tH ? 'neutral' : 'smile', prop: 'phone', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, blink: (t % 3.1) > 3.0 });
    chatBubble(g, x + 110, GY - 660, 'hey', -1, 'rgba(255,255,255,.24)', pop(t, tT + 0.1));
  });
  FX.dust(g, t, { count: 28, color: '#d8c8ff', a: 0.3 });
} });

// s002 — "Never enough to actually show up."  waiting at a door that never opens, clock racing
registerShot('s002', { draw(g, t, info) {
  const cam = { z: 1.08 - 0.05 * ease.inOut(t / info.dur), x: 30 }, g0 = info.shot.start, tS = wt('show', g0, 1.11);
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' });
  layer(g, cam, 0.8, (g) => {
    FX.door(g, { x: E.W / 2 + 80, y: GY - 10, w: 230, h: 480, color: shade(M.wall, -0.25), open: 0, light: M.practical });
    FX.clock(g, E.W / 2 + 195, GY - 650, 46, 23 * 3600 + 40 * 60 + t * 900, { face: '#efe6f0' });
  });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 250, y: GY, s: 2.3, facing: 1, outfit: YOU, pose: breathe(POSES.stand, t, 1, 2), expr: t < tS ? 'worried' : 'sad', look: [0.6, 0], rim: { color: M.rim, dir: [1, -0.4], w: 5 } }));
  FX.dust(g, t, { count: 24, color: '#d8c8ff', a: 0.3 });
} });

// s003 — "There's a name for this. It's called breadcrumbing."  THEM walks away dropping glowing crumbs; title
registerShot('s003', { draw(g, t, info) {
  const cam = { z: 1 + 0.06 * ease.inOut(t / info.dur), x: 40 * t }, g0 = info.shot.start, ui = S().ui;
  const { GY, M } = trail(g, t, cam);
  const tB = wt('breadcrumbing', g0, 1.93), tx = E.W * 0.6 + t * 130;
  layer(g, cam, 1, (g) => {
    for (let i = 0; i < 16; i++) { const cx = -200 + i * ((tx - 40 + 200) / 16); crumb(g, cx + (i % 2) * 14, GY + 16 + (i % 3) * 6, 7, 1); }
    drawFigure(g, { x: tx, y: GY, s: 1.85, facing: 1, outfit: THEM, pose: walkPose(t * 2 * Math.PI * 0.9), expr: 'neutral', rim: { color: M.rim, dir: [1, -0.5], w: 4 } });
  });
  FX.dust(g, t, { count: 24, color: '#ffffff', a: 0.2 });
  label(g, 'BREADCRUMBING', E.H * 0.2, pop(t, tB), ui.gold, V(96, 100));
} });

// s004 — "And once you see it, you'll spot it everywhere."  face; crumbs light up all around
registerShot('s004', { draw(g, t, info) {
  const M = mood('night'), g0 = info.shot.start, tE = wt('everywhere', g0, 2.0);
  blurLayer(g, 14, (g) => trail(g, t, { z: 1.5, y: -150 })); veil(g, '#08060e', 0.35);
  const r = V(300, 350) * (1 + 0.04 * t), cy = E.H * 0.5;
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: t < tE - 0.3 ? 'thinking' : 'awe', look: [Math.sin(t * 2) * 0.5, 0], rimColor: M.rim, rimSide: 1, blink: (t % 3) > 2.9 });
  const rd = rng(4);
  for (let i = 0; i < 44; i++) { const x = rd() * E.W, y = 60 + rd() * E.H * 0.72, st = tE - 0.25 + rd() * 0.6, rr = 6 + rd() * 8;
    if (Math.hypot(x - E.W / 2, y - cy) < r * 1.05) continue; crumb(g, x, y + Math.sin(t * 2 + i) * 6, rr, ease.out(prog(t, st, st + 0.25))); }
} });
