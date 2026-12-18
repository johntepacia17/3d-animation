// shots/05_thumb.js — thumbnail still (not in the video timeline; rendered via a temporary s022 entry).
import { E, S, registerShot, layer, glow, alpha, text } from '/engine/core.js';
import { drawFigure, POSES, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { trail, crumb } from '../sets/trail.js';
import { chatBubble } from '../sets/phone.js';
import { YOU, THEM } from '../cast.js';

registerShot('s022', { draw(g) {
  const ui = S().ui, cam = { z: 1.0 }, bgCam = { z: 1.0, x: -1800 };         // bgCam slides the moon off-frame so it can't touch the headline
  const { GY, M } = trail(g, 0, bgCam);
  layer(g, cam, 1, (g) => {
    for (let i = 0; i < 9; i++) { const x = 330 + i * 75 + (i % 2) * 14; crumb(g, x, GY + 18 + (i % 3) * 6, 8 + (i % 2) * 2, 1); }
    drawFigure(g, { x: E.W - 170, y: GY, s: 1.7, facing: 1, outfit: THEM, pose: walkPose(1.2), expr: 'smirk', rim: { color: M.rim, dir: [-1, -0.5], w: 4 } });
    glow(g, 310, GY - 560, 420, ui.gold, 0.35);
    drawFigure(g, { x: 200, y: GY + 60, s: 3.0, facing: 1, outfit: YOU, pose: POSES.phone, expr: 'worried', prop: 'phone', look: [0.6, 0.3], rim: { color: ui.gold, dir: [1, -0.4], w: 6 } });
    chatBubble(g, 340, GY - 600, 'hey', -1, 'rgba(255,255,255,.3)', 1);
  });
  text(g, 'JUST', E.W / 2, 230, { size: 170, color: ui.cream, glow: 36, glowColor: alpha(ui.gold, 0.8), weight: 900, stroke: 30, strokeColor: 'rgba(14,4,14,.95)', spacing: 6 });
  text(g, 'CRUMBS?', E.W / 2, 440, { size: 230, color: ui.gold, glow: 50, glowColor: 'rgba(255,90,140,.95)', weight: 900, stroke: 36, strokeColor: 'rgba(14,4,14,.95)', spacing: 4 });
  FX.dust(g, 1, { count: 26, color: '#ffffff', a: 0.25 });
} });
