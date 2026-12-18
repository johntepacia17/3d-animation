// shots/05_thumb.js — thumbnail still (not in the video timeline; rendered via a temporary s022 entry).
import { E, S, registerShot, mood, glow, alpha, text, measure } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { globe, space } from '../sets/globe.js';
import { YOU } from '../cast.js';

registerShot('s022', { draw(g) {
  const ui = S().ui, M = mood('void'), cx = E.W / 2, cy = E.H * 0.775, R = 420;
  space(g, 0, { seed: 14 });
  FX.rings(g, cx, cy, 0.3, { count: 3, r0: R + 40, r1: R + 320, speed: 1, color: ui.blueprint, a: 0.45, w: 4 });
  globe(g, cx, cy, R, 1.2, { blur: 0.45, eq: 1, sx: 1.04, sy: 0.97 });
  for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.12; g.strokeStyle = alpha('#cfeeff', 0.5); g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R + 70 + i * 22, a, a + 0.55); g.stroke(); }
  glow(g, cx, cy - R * 0.97, 260, ui.gold, 0.35);
  drawFigure(g, { x: cx, y: cy - R * 0.97 + 6, s: 1.45, facing: 1, outfit: YOU, pose: POSES.handsOnHead, expr: 'shocked', rim: { color: M.rim, dir: [1, -0.5], w: 5 } });
  // heading: "WHAT HAPPENS IF EARTH'S SPIN DOUBLES?" auto-fitted to the frame width
  const fit = (str, max) => Math.min(max, (E.W - 90) / (measure(g, str, 100) / 100));
  const lines = [['WHAT HAPPENS IF', 150, ui.cream, 175], ['EARTH’S SPIN', 210, ui.cream, 345], ['DOUBLES?', 300, ui.gold, 565]];
  lines.forEach(([str, max, col, y], i) => text(g, str, cx, y, { size: fit(str, max), color: col, glow: i === 2 ? 50 : 34, glowColor: i === 2 ? 'rgba(255,190,90,.9)' : alpha(ui.blueprint, 0.8), weight: 900, stroke: i === 2 ? 38 : 28, strokeColor: 'rgba(4,10,24,.95)', spacing: 3 }));
} });
