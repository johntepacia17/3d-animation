// shots/05_thumb.js — thumbnail still (not in the video timeline; rendered via a temporary s021 entry).
import { E, S, registerShot, mood, blurLayer, veil, glow, alpha, text, measure } from '/engine/core.js';
import { drawFigure, POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { room } from '../sets/room.js';
import { nightstand } from '../sets/bedroom.js';
import { YOU } from '../cast.js';

registerShot('s021', { draw(g, t) {
  const ui = S().ui, cam = { z: 1.2, x: 40, y: 60 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' });
  nightstand(g, E.W / 2 + 330, GY, 2.0, 1, M, { phone: false });
  glow(g, E.W / 2 - 10, GY - 520, 520, '#9fd8ff', 0.5);
  drawFigure(g, { x: E.W / 2 - 200, y: GY, s: 2.7, facing: 1, outfit: YOU, pose: { ...POSES.phone, eF: [26, -150], hF: [58, -190] }, expr: 'worried', prop: 'phone', rim: { color: M.rim, dir: [1, -0.4], w: 6 }, look: [0.7, 0.4] });
  FX.dust(g, 1, { count: 30, color: '#d8c8ff', a: 0.3 });
  const fit = (str, max) => Math.min(max, (E.W - 90) / (measure(g, str, 100) / 100));
  text(g, '30 DAYS', E.W / 2, 230, { size: fit('30 DAYS', 260), color: ui.gold, glow: 50, glowColor: 'rgba(255,150,80,.95)', weight: 900, stroke: 36, strokeColor: 'rgba(16,6,18,.95)', spacing: 6 });
  text(g, 'NO PHONE?', E.W / 2, 450, { size: fit('NO PHONE?', 200), color: ui.cream, glow: 36, glowColor: alpha('#9fd8ff', 0.8), weight: 900, stroke: 30, strokeColor: 'rgba(16,6,18,.95)', spacing: 4 });
} });
