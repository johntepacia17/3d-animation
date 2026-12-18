// shots/05_thumb.js — thumbnail still (not in the video timeline; rendered via a temporary s020 entry).
import { E, S, registerShot, mood, blurLayer, veil, glow, alpha, text, measure } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { room } from '../sets/room.js';
import { gent, monocle } from '../sets/mem.js';
import { YOU } from '../cast.js';

registerShot('s020', { draw(g, t) {
  const ui = S().ui, M = mood('interiorWarm'), GY = E.H * 0.68;
  blurLayer(g, 10, (g) => room(g, 0, { z: 1.2 }, { mood: 'interiorWarm' })); veil(g, '#140a10', 0.35);
  glow(g, E.W / 2, E.H * 0.52, 620, '#ffb38a', 0.3);
  gent(g, E.W / 2, E.H * 0.54, 300, { expr: 'smile' });
  monocle(g, E.W / 2, E.H * 0.54, 300, 1, true);
  text(g, '?', E.W / 2 + 400, E.H * 0.4, { size: 300, color: ui.gold, weight: 900, glow: 40, glowColor: alpha(ui.gold, 0.8), stroke: 20, strokeColor: 'rgba(20,8,20,.9)' });
  drawFigure(g, { x: E.W / 2 - 330, y: GY + 330, s: 2.0, facing: 1, outfit: YOU, pose: POSES.shrug, expr: 'confused', rim: { color: M.rim, dir: [1, -0.5], w: 6 } });
  FX.dust(g, 1, { count: 26, color: '#ffe2b0', a: 0.3 });
  const fit = (str, max) => Math.min(max, (E.W - 90) / (measure(g, str, 100) / 100));
  text(g, 'MONOCLE?', E.W / 2, 220, { size: fit('MONOCLE?', 230), color: ui.cream, glow: 36, glowColor: alpha(ui.gold, 0.8), weight: 900, stroke: 34, strokeColor: 'rgba(20,8,20,.95)', spacing: 6 });
  text(g, 'MANDELA EFFECT', E.W / 2, 400, { size: fit('MANDELA EFFECT', 120), color: ui.gold, glow: 30, glowColor: 'rgba(255,120,160,.8)', weight: 900, stroke: 24, strokeColor: 'rgba(20,8,20,.95)', spacing: 4 });
} });
