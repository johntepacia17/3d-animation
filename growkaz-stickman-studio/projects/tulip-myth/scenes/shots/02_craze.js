// shots/02_craze.js — the real craze, winter 1636–37, staggering prices, the crash, the historian, the records, the booming harbor.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, glow, alpha, shade, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { canal, tavern, harbor, tulip, bulb } from '../sets/dutch.js';
import { wt, pop, label } from '../sets/_fx.js';
import { MERCHANT, BUYER, HISTORIAN } from '../cast.js';

const INK = { top: 'none' };

// s006 — "Yes, tulips were a craze."  a tavern auction, hands up
registerShot('s006', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.06 + 0.04 * t };
  const { GY, M } = tavern(g, t, cam), cx = E.W / 2;
  layer(g, cam, 1, (g) => {
    rr(g, cx - 200, GY - 230, 400, 26, 8); g.fillStyle = shade(M.wall, -0.5); g.fill(); seg(g, [[cx - 170, GY - 204], [cx - 170, GY]], 12, shade(M.wall, -0.6)); seg(g, [[cx + 170, GY - 204], [cx + 170, GY]], 12, shade(M.wall, -0.6));
    rr(g, cx - 40, GY - 290, 80, 60, 10); g.fillStyle = '#8a5a3a'; g.fill(); tulip(g, cx, GY - 290, 1.2, true); glow(g, cx, GY - 480, 200, ui.gold, 0.35);
    const people = [[cx - 380, 1, MERCHANT], [cx - 250, 1, INK], [cx + 250, -1, INK], [cx + 380, -1, BUYER]];
    people.forEach(([x, f, o], i) => { const up = Math.sin(t * 5 + i * 1.7) > 0.2; drawFigure(g, { x, y: GY, s: 1.75, facing: f, outfit: o, pose: breathe(up ? POSES.pointUp : POSES.stand, t, 1, i), expr: up ? 'joy' : 'happy', rim: { color: M.rim, dir: [0, -1], w: 4 } }); });
  });
  label(g, 'A REAL CRAZE', E.H * 0.15, pop(t, wt('craze', g0, 1.72)), ui.gold, V(130, 140));
  FX.dust(g, t, { count: 30, color: '#ffe2b0', a: 0.35 });
} });

// s007 — "In the winter of 1636 and 1637,"  snow on the canal
registerShot('s007', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, t36 = wt('1636', g0, 0.73), t37 = wt('1637', g0, 2.05), cam = { z: 1.05, x: 30 * t };
  const { GY, M } = canal(g, t, cam, { mood: 'night', snow: true });
  layer(g, cam, 1, (g) => { const x = E.W / 2 - 200 + t * 110; glow(g, x + 60, GY - 300, 120, '#ffd27a', 0.5); drawFigure(g, { x, y: GY, s: 1.9, facing: 1, outfit: MERCHANT, pose: walkPose(t * 5.5), expr: 'happy', prop: null, rim: { color: M.rim, dir: [1, -0.5], w: 5 } }); bulb(g, x + 70, GY - 300, 0.8, 0.8); });
  label(g, 'WINTER', E.H * 0.11, pop(t, wt('winter', g0, 0.35)), '#cfe3ff', V(140, 150));
  label(g, t < t37 ? '1636' : '1636 – 1637', E.H * 0.2, pop(t, t36), ui.gold, V(130, 140));
} });

// shared price chart (no numbers): rises steeply, then crashes
function chart(g, t, draw, crashK, ui, c) {
  const x0 = 90, x1 = E.W - 90, base = E.H * 0.72, top = E.H * 0.5, n = 40;
  seg(g, [[x0, base], [x1, base]], 4, alpha(c, 0.6)); seg(g, [[x0, base], [x0, top - 40]], 4, alpha(c, 0.6));
  text(g, 'PRICE', x0 + 10, top - 60, { size: 34, color: alpha(c, 0.8), font: FONTS.ui, weight: 900, align: 'left', spacing: 3 });
  const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, rise = Math.pow(u, 3.2); pts.push([lerp(x0, x1 - 200, u), base - rise * (base - top)]); }
  const peak = pts[n]; const crashEnd = [x1 - 40, base - 20];
  g.strokeStyle = ui.gold; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]);
  const m = Math.floor(draw * n); for (let i = 1; i <= m; i++) g.lineTo(...pts[i]); g.stroke();
  let head = pts[m]; if (crashK > 0) { const p = [lerp(peak[0], crashEnd[0], crashK), lerp(peak[1], crashEnd[1], ease.in(crashK))]; seg(g, [peak, p], 9, ui.accent); head = p; }
  glow(g, head[0], head[1], 80, crashK > 0 ? ui.accent : ui.gold, 0.8);
}

// s008 — "a few rare bulbs sold for staggering prices."
registerShot('s008', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tR = wt('rare', g0, 0.52), tS = wt('staggering', g0, 2.06);
  const k = ease.outBack(prog(t, tR - 0.1, tR + 0.4)); if (k > 0) { glow(g, E.W / 2, E.H * 0.33, 260, ui.gold, 0.4); tulip(g, E.W / 2, E.H * 0.43, 1.6 * k, true); rr(g, E.W / 2 - 110, E.H * 0.43, 220, 30, 8); g.fillStyle = alpha(c, 0.7); g.fill(); }
  chart(g, t, ease.inOut(prog(t, 0.2, info.dur - 0.2)), 0, ui, c);
  label(g, 'RARE BULBS', E.H * 0.1, pop(t, tR), ui.cream, V(130, 140));
  label(g, 'STAGGERING PRICES', E.H * 0.18, pop(t, tS), ui.gold, V(100, 110));
} });

// s009 — "Then the prices crashed."
registerShot('s009', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tC = wt('crashed', info.shot.start, 1.17), ck = prog(t, tC - 0.25, tC + 0.35);
  g.save(); g.translate(E.W / 2, E.H * 0.43); g.rotate(0.7 * ease.out(ck)); g.translate(-E.W / 2, -E.H * 0.43); tulip(g, E.W / 2, E.H * 0.43, 1.6, true, 1 - 0.4 * ck); g.restore();
  rr(g, E.W / 2 - 110, E.H * 0.43, 220, 30, 8); g.fillStyle = alpha(c, 0.7); g.fill();
  chart(g, t, 1, ck, ui, c);
  if (t > tC && t < tC + 0.3) { g.save(); g.fillStyle = `rgba(255,80,80,${0.25 * (1 - prog(t, tC, tC + 0.3))})`; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  label(g, 'CRASH', E.H * 0.15, pop(t, tC), ui.accent, V(180, 200));
} });

// s010 — "But when historian Anne Goldgar searched the records,"  the archive
registerShot('s010', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.05 + 0.05 * t, x: -40 + 30 * t };
  const { GY, M } = tavern(g, t, cam, { shelves: true }), x = E.W / 2 - 120 + t * 50;
  layer(g, cam, 1, (g) => { glow(g, x + 60, GY - 420, 220, M.practical, 0.45); drawFigure(g, { x, y: GY, s: 2.1, facing: 1, outfit: HISTORIAN, pose: breathe(posesAt(t, [[0, POSES.think], [1.5, POSES.reach], [2.5, POSES.holdFront]]), t), expr: 'thinking', prop: t > 2.5 ? 'paper' : null, look: [0.6, -0.4], rim: { color: M.rim, dir: [1, -0.5], w: 5 } }); });
  label(g, 'ANNE GOLDGAR', E.H * 0.11, pop(t, wt('anne', g0, 1.12)), ui.cream, V(120, 130));
  label(g, 'THE RECORDS', E.H * 0.19, pop(t, wt('records', g0, 2.72)), ui.gold, V(120, 130));
  FX.dust(g, t, { count: 34, color: '#ffe2b0', a: 0.35 });
} });

// s011 — "she found little evidence of widespread ruin."  ledger pages: nearly all clean
registerShot('s011', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tL = wt('little', g0, 0.56), tW = wt('widespread', g0, 1.56);
  blurLayer(g, 14, (g) => tavern(g, t, { z: 1.4 }, { shelves: true })); veil(g, '#140a06', 0.45);
  const cx = E.W / 2, cy = E.H * 0.52, pw = 430, ph = 600, page = Math.floor(t / 0.55), flip = (t % 0.55) / 0.55, rd = rng(page + 3);
  rr(g, cx - pw - 20, cy - ph / 2 - 20, pw * 2 + 40, ph + 40, 18); g.fillStyle = '#5a3a22'; g.fill();
  for (const side of [-1, 1]) { const x0 = side < 0 ? cx - pw : cx; rr(g, x0, cy - ph / 2, pw, ph, 6); g.fillStyle = '#efe2c4'; g.fill();
    for (let i = 0; i < 12; i++) { const y = cy - ph / 2 + 50 + i * 44, red = rd() < 0.06; seg(g, [[x0 + 40, y], [x0 + pw - 40 - (i % 4) * 30, y]], 7, red ? '#c0392b' : 'rgba(90,58,34,.45)'); if (red) circle(g, x0 + pw - 30, y, 10, '#c0392b'); } }
  if (flip < 0.35) { const k = flip / 0.35; g.save(); g.translate(cx, cy); g.scale(1 - 2 * k, 1); rr(g, 0, -ph / 2, pw, ph, 6); g.fillStyle = '#e4d4b0'; g.fill(); g.restore(); }
  seg(g, [[cx, cy - ph / 2], [cx, cy + ph / 2]], 6, 'rgba(0,0,0,.25)');
  label(g, 'LITTLE EVIDENCE', E.H * 0.11, pop(t, tL), ui.gold, V(120, 130));
  label(g, 'OF WIDESPREAD RUIN', E.H * 0.19, pop(t, tW), ui.accent, V(100, 110));
} });

// s012 — "And the Dutch economy kept booming."  a busy golden harbor
registerShot('s012', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.05 + 0.04 * t, x: 20 * t };
  const { GY, M } = harbor(g, t, cam);
  layer(g, cam, 1, (g) => { for (let i = 0; i < 5; i++) { const dir = i % 2 ? 1 : -1, x = E.W / 2 - 420 + i * 210 + dir * ((t * 80) % 160); drawFigure(g, { x, y: GY, s: 1.35, facing: dir, outfit: i === 2 ? MERCHANT : i === 4 ? BUYER : INK, pose: walkPose(t * 6 + i), expr: 'happy', rim: { color: M.rim, dir: [0, -1], w: 3 } }); }
    for (let i = 0; i < 3; i++) { rr(g, E.W / 2 - 360 + i * 300, GY - 70, 90, 70, 6); g.fillStyle = '#7a5a3a'; g.fill(); } });
  label(g, 'KEPT BOOMING', E.H * 0.15, pop(t, wt('booming', g0, 1.53)), ui.gold, V(130, 140));
  FX.dust(g, t, { count: 30, color: '#ffe2b0', a: 0.35 });
} });
