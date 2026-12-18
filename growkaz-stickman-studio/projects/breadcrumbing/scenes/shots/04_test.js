// shots/04_test.js — the test: don't count crumbs, count meals; no trail; they show up; end screen.
import { E, V, S, registerShot, mood, layer, ease, prog, clamp, lerp, seg, circle, rr, glow, alpha, shade, linGrad, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { trail, trailGround, crumb } from '../sets/trail.js';
import { heart } from '../sets/_util.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, KEEPER, CAST } from '../cast.js';

// s016 — "So here's the test."
registerShot('s016', { draw(g, t, info) {
  const cam = { z: 1.1 + 0.05 * t, x: 20 }, ui = S().ui;
  const { GY } = trail(g, t, cam);
  layer(g, cam, 1, (g) => { for (let i = 0; i < 12; i++) crumb(g, 80 + i * 90 + (i % 2) * 20, GY + 18 + (i % 3) * 5, 7, 1); });
  label(g, 'THE TEST', E.H * 0.25, pop(t, wt('test', info.shot.start, 0.58)), ui.gold, V(150, 170));
} });

// s017 — "Don't count the crumbs."  a crumb counter ticks up, then gets crossed out
registerShot('s017', { draw(g, t, info) {
  const GY = trailGround(), cam = { z: 2.0 + 0.06 * t, y: GY - E.H / 2 + 20 }, ui = S().ui, tC = wt('crumbs', info.shot.start, 0.68);
  trail(g, t, cam);
  const rd = rng(12), n = Math.min(12, Math.floor(t / 0.06));
  layer(g, cam, 1, (g) => { for (let i = 0; i < 12; i++) { const x = E.W / 2 + (rd() - 0.5) * 480, y = GY + 10 + rd() * 30; crumb(g, x, y, 7, i < n ? 1 : 0.25); } });
  UI.readout(g, { label: 'CRUMBS', value: String(n), x: E.W / 2, y: E.H * 0.2, align: 'center', size: V(130, 150), a: 1 });
  const k = ease.out(prog(t, tC + 0.15, tC + 0.45)); if (k > 0) { seg(g, [[E.W / 2 - 300, E.H * 0.2], [E.W / 2 - 300 + 600 * k, E.H * 0.2]], 16, ui.accent); }
} });

// s018 — "Count the meals."  a real dinner for two, warm candlelight
registerShot('s018', { draw(g, t, info) {
  const cam = { z: 1.5 + 0.06 * t, y: 120 }, ui = S().ui, tM = wt('meals', info.shot.start, 0.46);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  layer(g, cam, 1, (g) => {
    const top = GY - 240, cx = E.W / 2;
    seg(g, [[cx - 260, top], [cx - 260, GY]], 14, shade(M.wall, -0.6)); seg(g, [[cx + 260, top], [cx + 260, GY]], 14, shade(M.wall, -0.6));
    rr(g, cx - 380, top - 22, 760, 30, 12); g.fillStyle = shade(M.wall, -0.5); g.fill(); g.fillStyle = alpha(M.practical, 0.35); g.fillRect(cx - 372, top - 22, 744, 4);
    for (const dx of [-200, 200]) {                                         // plates with food + steam
      g.fillStyle = '#f2ece4'; g.beginPath(); g.ellipse(cx + dx, top - 26, 120, 26, 0, 0, 7); g.fill();
      g.fillStyle = ui.gold; g.beginPath(); g.ellipse(cx + dx - 20, top - 44, 56, 26, 0, Math.PI, 0); g.fill();
      g.fillStyle = ui.accent; g.beginPath(); g.ellipse(cx + dx + 40, top - 40, 34, 20, 0, Math.PI, 0); g.fill();
      for (let s = 0; s < 3; s++) { g.strokeStyle = alpha('#ffffff', 0.35); g.lineWidth = 5; g.beginPath(); for (let k = 0; k <= 12; k++) { const yy = top - 80 - k * 12, xx = cx + dx - 30 + s * 30 + Math.sin(t * 3 + k * 0.6 + s) * 10; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
    }
    rr(g, cx - 12, top - 120, 24, 96, 8); g.fillStyle = '#f2ece4'; g.fill(); circle(g, cx, top - 132 + Math.sin(t * 12) * 2, 12, '#ffd28a'); glow(g, cx, top - 132, 260, M.practical, 0.7);
  });
  label(g, 'MEALS', E.H * 0.2, pop(t, tM), ui.gold, V(150, 170));
  FX.dust(g, t, { count: 30, color: '#ffd9a0', a: 0.4 });
} });

// s019 — "Someone who wants you doesn't leave a trail."  the crumbs fade out; warm light grows ahead
registerShot('s019', { draw(g, t, info) {
  const cam = { z: 1.05 + 0.05 * ease.inOut(t / info.dur), x: 30 * t }, ui = S().ui, g0 = info.shot.start, tT = wt('trail', g0, 1.84);
  const { GY, M } = trail(g, t, cam);
  layer(g, cam, 1, (g) => {
    for (let i = 0; i < 14; i++) crumb(g, -100 + i * 110 + (i % 2) * 20, GY + 18 + (i % 3) * 5, 7, 1 - ease.out(prog(t, 0.3 + i * 0.1, 0.6 + i * 0.1)));
    glow(g, E.W + 120, GY - 260, 700, ui.gold, 0.45 * ease.inOut(prog(t, 0.4, info.dur)));
    drawFigure(g, { x: E.W / 2 - 60, y: GY, s: 1.9, facing: 1, outfit: YOU, pose: breathe(POSES.stand, t, 1, 4), expr: t < 1.2 ? 'thinking' : 'smile', look: [0.8, 0], rim: { color: ui.gold, dir: [1, -0.3], w: 5 } });
  });
  label(g, 'NO TRAIL', E.H * 0.2, pop(t, tT), ui.cream, V(130, 150));
} });

// s020 — "They show up."  the door opens, KEEPER walks in, YOU lights up
registerShot('s020', { draw(g, t, info) {
  const cam = { z: 1.06 + 0.04 * t, x: 20 }, tS = wt('show', info.shot.start, 0.27);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  const open = ease.out(prog(t, 0, 0.35)), dx = E.W / 2 + 190;
  layer(g, cam, 0.8, (g) => { FX.door(g, { x: E.W / 2 + 80, y: GY - 10, w: 230, h: 480, color: shade(M.wall, -0.25), open, light: M.practical }); glow(g, E.W / 2 + 195, GY - 250, 500, M.practical, 0.4 * open); });
  layer(g, cam, 1, (g) => {
    FX.pool(g, E.W / 2 + 160, GY + 20, 380, 60, M.practical, 0.35 * open);
    const kx = lerp(dx, E.W / 2 + 150, ease.out(prog(t, 0.15, 0.9))), walking = t > 0.15 && t < 0.9;
    drawFigure(g, { x: kx, y: GY, s: 2.2, facing: -1, outfit: KEEPER, pose: walking ? walkPose(t * 2 * Math.PI * 0.9) : breathe(POSES.wave, t, 1, 5), expr: 'smile', rim: { color: M.rim, dir: [1, -0.3], w: 5 } });
    drawFigure(g, { x: E.W / 2 - 250, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tS, POSES.cheer]]), t, 1, 1), expr: t < tS ? 'surprised' : 'joy', rim: { color: M.rim, dir: [1, -0.3], w: 5 } });
  });
  FX.dust(g, t, { count: 30, color: '#ffd9a0', a: 0.4 });
} });

// s021 — "Follow for more hidden psychology."  end screen
registerShot('s021', { draw(g, t, info) {
  const M = mood('dusk'), ui = S().ui;
  UI.endScreen(g, t, { question: 'CRUMBS OR MEALS?', cast: CAST, moodColors: [shade(M.sky[0], -0.5), shade(M.sky[1], -0.5), shade(M.wall, -0.3)], rim: M.rim });
  const k = ease.out(prog(t, 0.3, 1.0)), cx = E.W / 2, cy = E.H * 0.5;
  g.save(); g.globalAlpha *= k; g.fillStyle = '#f2ece4'; g.beginPath(); g.ellipse(cx, cy + 40, 300, 90, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.beginPath(); g.ellipse(cx, cy + 40, 220, 60, 0, 0, 7); g.fill(); g.restore();
  glow(g, cx, cy - 20, 420, ui.accent, 0.3 * k); heart(g, cx, cy - 10, 100 * k * (0.92 + 0.08 * Math.sin(t * 4)), ui.accent);
  const rd = rng(2); for (let i = 0; i < 10; i++) crumb(g, cx + (rd() - 0.5) * 700, cy + 150 + rd() * 120, 6, 0.6 * k);
} });
