// shots/05_thumb.js — thumbnail still (not in the video timeline; rendered via a temporary s021 entry).
import { E, S, registerShot, mood, blurLayer, veil, glow, alpha, text, measure, rr, ring, circle, seg } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { canal, tulip } from '../sets/dutch.js';
import { YOU } from '../cast.js';

registerShot('s021', { draw(g, t) {
  const ui = S().ui, M = mood('golden'), GY = E.H * 0.68;
  blurLayer(g, 8, (g) => canal(g, 0, { z: 1.15 }, { mood: 'golden' })); veil(g, '#140a06', 0.3);
  const cx = E.W / 2 + 90, ty = GY - 40;
  glow(g, cx, ty - 420, 520, M.key, 0.5);
  rr(g, cx - 150, ty, 300, 50, 12); g.fillStyle = '#5a3a22'; g.fill(); rr(g, cx - 110, ty + 50, 220, 300, 10); g.fillStyle = '#4a2e1c'; g.fill();
  tulip(g, cx, ty, 3.0, true);
  g.save(); g.translate(cx, ty + 215); g.rotate(-0.14); rr(g, -205, -85, 410, 170, 16); g.fillStyle = 'rgba(20,8,4,.55)'; g.fill(); g.strokeStyle = '#ff6a4a'; g.lineWidth = 16; g.stroke();
  text(g, 'MYTH?', 0, 6, { size: 130, color: '#ff7a5a', weight: 900, spacing: 6, glow: 24, glowColor: 'rgba(255,90,60,.8)' }); g.restore();
  const yx = E.W / 2 - 330; drawFigure(g, { x: yx, y: GY + 260, s: 2.4, facing: 1, outfit: YOU, pose: POSES.point, expr: 'surprised', rim: { color: M.rim, dir: [1, -0.5], w: 6 } });
  const mx = yx + 230, my = GY - 300; ring(g, mx, my, 90, 16, '#3a2a1a'); circle(g, mx, my, 82, 'rgba(220,240,255,.22)'); seg(g, [[mx - 60, my + 65], [mx - 130, my + 150]], 22, '#3a2a1a');
  FX.dust(g, 1, { count: 30, color: '#ffe2b0', a: 0.35 });
  const fit = (str, max) => Math.min(max, (E.W - 90) / (measure(g, str, 100) / 100));
  text(g, 'TULIP', E.W / 2, 210, { size: fit('TULIP', 250), color: ui.cream, glow: 36, glowColor: alpha(ui.gold, 0.8), weight: 900, stroke: 34, strokeColor: 'rgba(20,8,4,.95)', spacing: 8 });
  text(g, 'MANIA', E.W / 2, 430, { size: fit('MANIA', 250), color: ui.gold, glow: 46, glowColor: 'rgba(255,150,60,.9)', weight: 900, stroke: 34, strokeColor: 'rgba(20,8,4,.95)', spacing: 8 });
} });
