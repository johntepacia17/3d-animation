// shots/05_thumb.js — thumbnail still (not in the video timeline; rendered via a temporary s021 entry).
import { E, S, registerShot, mood, blurLayer, veil, glow, alpha, text, seg, measure } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { room } from '../sets/room.js';
import { giftBox, hook } from '../sets/props.js';
import { YOU, GIVER } from '../cast.js';

registerShot('s021', { draw(g) {
  const ui = S().ui, M = mood('interiorWarm'), GY = E.H * 0.9;
  blurLayer(g, 12, (g) => room(g, 0, { z: 1.3, y: 120 }, { mood: 'interiorWarm' })); veil(g, '#14100a', 0.35);
  const you = E.W / 2 - 200, giver = E.W / 2 + 280, gx = you + 250, gy = GY - 152 * 2.8 - 5;
  drawFigure(g, { x: giver, y: GY, s: 2.5, facing: -1, outfit: GIVER, pose: { ...POSES.reach, hF: [70, -230], eF: [40, -196] }, expr: 'smirk', rim: { color: M.rim, dir: [-1, -0.4], w: 5 } });
  const hx = giver - 70 * 2.5, hy = GY - 230 * 2.5, tipX = gx + 10, tipY = gy - 560, eyeY = gy - 182 - 190;   // fishing rod from the giver's hand, hook catching the bow
  seg(g, [[hx + 30, hy + 40], [tipX, tipY]], 12, '#5a3a22'); seg(g, [[tipX, tipY], [tipX, eyeY - 10]], 3, alpha(ui.cream, 0.9));
  glow(g, gx, gy - 120, 300, ui.gold, 0.4);
  drawFigure(g, { x: you, y: GY, s: 2.8, facing: 1, outfit: YOU, pose: POSES.holdFront, expr: 'happy', look: [0.3, 0.5], rim: { color: M.rim, dir: [1, -0.4], w: 6 } });
  giftBox(g, gx, gy, 1.9);
  hook(g, tipX, eyeY, 1.25, ui.cream);
  const fit = (str, max) => Math.min(max, (E.W - 90) / (measure(g, str, 100) / 100));
  text(g, 'NOT REALLY', E.W / 2, 215, { size: fit('NOT REALLY', 190), color: ui.cream, glow: 34, glowColor: alpha(ui.gold, 0.7), weight: 900, stroke: 30, strokeColor: 'rgba(14,8,4,.95)', spacing: 4 });
  text(g, 'FREE', E.W / 2, 450, { size: 290, color: ui.gold, glow: 50, glowColor: 'rgba(255,170,60,.9)', weight: 900, stroke: 38, strokeColor: 'rgba(14,8,4,.95)', spacing: 10 });
  FX.dust(g, 1, { count: 26, color: '#ffe2b0', a: 0.35 });
} });
