// shots/04_payoff.js — "not a gamble", steady, chaotic highs, face, the loop, end screen.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, clamp, lerp, wordTime, seg, circle, ring, glow, alpha, shade, text, rng } from '/engine/core.js';
import { drawFigure, POSES, walkPose, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { casino, slotMachine } from '../sets/casino.js';
import { room } from '../sets/room.js';
import { heart } from '../sets/_util.js';
import { YOU, CAST } from '../cast.js';

// s018 — "Real love isn't a gamble."  the slot machine powers down on "gamble"
registerShot('s018', { draw(g, t, info) {
  const ui = S().ui, g0 = info.shot.start, tG = (wordTime('gamble', g0) ?? g0 + 1.29) - g0, off = t > tG;
  const lit = off ? Math.max(0, 1 - (t - tG) * 4) : 1;
  blurLayer(g, 12, (g) => casino(g, t, { z: 1.25 })); veil(g, '#000', 0.45 + 0.3 * (1 - lit));
  const cam = { z: 1 + 0.05 * (t / info.dur) };
  layer(g, cam, 1, (g) => slotMachine(g, E.W / 2, E.H * 0.86, 2.0, { t, spinning: [!off, !off, !off], reels: ['heart', 'seven', 'heart'], lever: 0, lit: lit > 0.5 ? 1 : 0 }));
  FX.dust(g, t, { count: 24 });
  UI.bigLine(g, t - (tG - 0.05), { str: 'NOT A GAMBLE', dur: info.dur - tG + 0.05, y: E.H * 0.17, size: V(100, 112), color: ui.cream });
} });

// s019 — "It's steady."  one calm, regular heartbeat line
function beat(u) {
  if (u < 70) return 0; if (u < 110) return -16 * Math.sin((u - 70) / 40 * Math.PI);
  if (u < 150) return 0; if (u < 162) return 18 * ((u - 150) / 12); if (u < 178) return 18 - (18 + 150) * ((u - 162) / 16);
  if (u < 194) return -150 + (150 + 40) * ((u - 178) / 16); if (u < 206) return 40 * (1 - (u - 194) / 12);
  if (u < 250) return 0; if (u < 300) return -30 * Math.sin((u - 250) / 50 * Math.PI); return 0;
}
registerShot('s019', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, g0 = info.shot.start, tS = (wordTime('steady', g0) ?? g0 + 0.43) - g0, P = 340, y0 = E.H * 0.5;
  g.strokeStyle = ui.gold; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  for (let x = 30; x <= E.W - 30; x += 4) { const yy = y0 + beat((x + t * 360) % P) * 1.3; x === 30 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke();
  glow(g, E.W - 120, y0, 160, ui.gold, 0.5);
  const a = ease.outBack(prog(t, tS - 0.05, tS + 0.3)); text(g, 'STEADY', E.W / 2, E.H * 0.2, { size: V(150, 180) * (0.8 + 0.2 * a), color: ui.gold, glow: 36, glowColor: alpha(ui.gold, 0.7), alpha: clamp(a), weight: 900, spacing: 6 });
} });

// s020 — "If the highs feel like winning,"  wild up-and-down line, a HIGH and a WIN
registerShot('s020', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start;
  const tH = (wordTime('highs', g0) ?? g0 + 0.4) - g0, tW = (wordTime('winning', g0) ?? g0 + 1.2) - g0;
  const rd = rng(33), n = 11, pts = [], x0 = 70, x1 = E.W - 70, base = E.H * 0.55;
  for (let i = 0; i < n; i++) pts.push([lerp(x0, x1, i / (n - 1)), base + (i % 2 ? 1 : -1) * (190 + rd() * 220) * (i === 0 ? 0.2 : 1)]);
  seg(g, [[x0, base], [x1, base]], 2, alpha(c, 0.35));
  const k = prog(t, 0.05, info.dur - 0.15) * (n - 1), full = Math.floor(k), fr = k - full;
  g.strokeStyle = ui.accent; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i <= full; i++) g.lineTo(...pts[i]); let head = pts[full];
  if (full < n - 1) { head = [lerp(pts[full][0], pts[full + 1][0], fr), lerp(pts[full][1], pts[full + 1][1], fr)]; g.lineTo(...head); } g.stroke();
  glow(g, head[0], head[1], 90, ui.accent, 0.8);
  const aH = ease.outBack(prog(t, tH, tH + 0.3)); if (aH > 0) text(g, 'HIGHS', E.W / 2, E.H * 0.16, { size: V(110, 130) * (0.8 + 0.2 * aH), color: ui.gold, glow: 28, glowColor: alpha(ui.gold, 0.7), alpha: clamp(aH), weight: 900, spacing: 4 });
  const aW = ease.outBack(prog(t, tW, tW + 0.3)); if (aW > 0) { text(g, 'WINNING', E.W / 2, E.H * 0.25, { size: V(110, 130) * (0.8 + 0.2 * aW), color: ui.cream, glow: 22, glowColor: alpha(ui.cream, 0.6), alpha: clamp(aW), weight: 900, spacing: 4 }); FX.sparkle(g, pts[3][0], pts[3][1], 70 * aW, '#ffffff', 0.9); }
} });

// s021 — "you might not just be in love."  thinking face, a heart that cracks on "love"
registerShot('s021', { draw(g, t, info) {
  const ui = S().ui, M = mood('interiorCool'), g0 = info.shot.start, tL = (wordTime('love', g0) ?? g0 + 1.19) - g0;
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: -60, y: -200 }, { mood: 'interiorCool' })); veil(g, '#08080e', 0.45);
  const r = V(300, 350) * (1 + 0.04 * t), cy = E.H * V(0.62, 0.55);
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: 'thinking', look: [0.5, -0.5], rimColor: M.rim, rimSide: 1, blink: (t % 3) > 2.9 });
  const a = ease.outBack(prog(t, tL - 0.1, tL + 0.3));
  if (a > 0) { const hx = E.W / 2, hy = E.H * 0.2, hr = 120 * (0.7 + 0.3 * a); glow(g, hx, hy, 300, ui.accent, 0.35 * a); heart(g, hx, hy, hr, ui.accent);
    seg(g, [[hx, hy - hr * 0.45], [hx - hr * 0.2, hy - hr * 0.1], [hx + hr * 0.15, hy + hr * 0.2], [hx - hr * 0.05, hy + hr * 0.9]], 8, S().ink); }
  FX.dust(g, t, { count: 22 });
} });

// s022 — "You might be in a loop."  YOU walking in a circle that never ends
registerShot('s022', { draw(g, t, info) {
  const ui = S().ui, M = mood('void'), g0 = info.shot.start, tL = (wordTime('loop', g0) ?? g0 + 0.93) - g0;
  backdrop(g, M.sky); FX.stars(g, t, { count: 90, area: [0, 0, E.W, E.H * 0.6] });
  const cx = E.W / 2, cy = E.H * 0.52, Rx = V(520, 400), Ry = V(190, 190), th = t * 2.2 + 1;
  g.save(); g.setLineDash([22, 18]); g.lineDashOffset = -t * 60; g.strokeStyle = alpha(ui.gold, 0.7); g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy, Rx, Ry, 0, 0, 7); g.stroke(); g.restore();
  glow(g, cx, cy, 640, ui.gold, 0.1);
  const x = cx + Math.cos(th) * Rx, y = cy + Math.sin(th) * Ry, dir = -Math.sin(th) > 0 ? 1 : -1, sc = 2.1 + 0.5 * Math.sin(th);
  FX.pool(g, x, y + 4, 150, 30, M.rim, 0.25);
  drawFigure(g, { x, y: y + 60, s: sc, facing: dir, outfit: YOU, pose: walkPose(t * 2 * Math.PI * 0.9), expr: 'worried', rim: { color: M.rim, dir: [0, -1], w: 4 } });
  const a = ease.outBack(prog(t, tL - 0.05, tL + 0.3)); if (a > 0) text(g, 'LOOP', E.W / 2, E.H * 0.17, { size: V(190, 230) * (0.8 + 0.2 * a), color: ui.gold, glow: 40, glowColor: alpha(ui.gold, 0.8), alpha: clamp(a), weight: 900, spacing: 8 });
} });

// s023 — "Follow for more hidden psychology."  end screen
registerShot('s023', { draw(g, t, info) {
  const M = mood('dusk');
  UI.endScreen(g, t, { question: 'LOVE OR LOOP?', cast: CAST, moodColors: [shade(M.sky[0], -0.5), shade(M.sky[1], -0.5), shade(M.wall, -0.3)], rim: M.rim });
  const ui = S().ui, cx = E.W / 2, cy = E.H * 0.5, k = ease.out(prog(t, 0.3, 1.0));      // loop + heart motif fills the middle
  g.save(); g.setLineDash([24, 18]); g.lineDashOffset = -t * 50; g.strokeStyle = alpha(ui.gold, 0.7 * k); g.lineWidth = 7; g.beginPath(); g.ellipse(cx, cy, 380, 150, 0, 0, 7); g.stroke(); g.restore();
  glow(g, cx, cy, 460, ui.accent, 0.25 * k); heart(g, cx, cy - 10, 100 * (0.9 + 0.1 * Math.sin(t * 4)) * k, ui.accent);
  FX.dust(g, t, { count: 24, color: '#ffd9a0', a: 0.35 });
} });
