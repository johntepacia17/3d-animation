// shots/05_thumb.js — thumbnail still (not part of the video timeline; rendered via a temporary s024 entry).
import { E, V, S, registerShot, mood, layer, blurLayer, veil, alpha, glow, text, rr } from '/engine/core.js';
import { drawFigure, POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { casino, slotMachine } from '../sets/casino.js';
import { heart } from '../sets/_util.js';
import { YOU } from '../cast.js';

registerShot('s024', { draw(g, t) {
  const ui = S().ui, M = mood('night');
  blurLayer(g, 14, (g) => casino(g, 0, { z: 1.25 })); veil(g, '#000', 0.5);
  glow(g, E.W / 2 + 80, E.H * 0.55, 900, ui.accent, 0.3);
  const GYm = E.H * 0.9, sm = 2.3, mx = E.W / 2 + 170;
  slotMachine(g, mx, GYm, sm, { t: 0, reels: ['heart', 'heart', 'heart'], lit: 1, lever: 0.8 });
  g.save(); g.setLineDash([30, 20]); g.strokeStyle = alpha(ui.gold, 0.9); g.lineWidth = 12; g.beginPath(); g.ellipse(mx, E.H * 0.62, 520, 330, -0.15, 0, 7); g.stroke(); g.restore();
  for (const [x, y, r, a] of [[130, 1000, 40, 0.9], [960, 760, 34, 0.8], [90, 640, 28, 0.7], [1000, 1150, 44, 0.9]]) { glow(g, x, y, r * 4, ui.accent, 0.5); heart(g, x, y, r, alpha(ui.accent, a)); }
  drawFigure(g, { x: 190, y: E.H * 0.9, s: 2.7, facing: 1, outfit: YOU, pose: { ...POSES.reach, hF: [62, -210], eF: [34, -170] }, expr: 'scared', rim: { color: M.rim, dir: [1, -0.3], w: 5 } });
  const big = 210;
  text(g, 'LOVE OR', E.W / 2, 250, { size: big, color: ui.cream, glow: 40, glowColor: alpha(ui.gold, 0.8), weight: 900, stroke: 34, strokeColor: 'rgba(15,4,12,.95)', spacing: 4 });
  text(g, 'LOOP?', E.W / 2, 470, { size: big * 1.25, color: ui.gold, glow: 50, glowColor: 'rgba(255,90,140,.95)', weight: 900, stroke: 38, strokeColor: 'rgba(15,4,12,.95)', spacing: 6 });
  FX.dust(g, 1, { count: 30 });
} });
