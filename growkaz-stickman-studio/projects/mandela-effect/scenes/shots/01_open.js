// shots/01_open.js — millions remember a prison death in the 1980s; he died in 2013; the title; your memory too.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, glow, alpha, shade, text, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { cell, bars, calendar, stamp, cross, memoryPic } from '../sets/mem.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU } from '../cast.js';

// tiny barred-window icon used inside thought bubbles
function cellIcon(g, x, y, s, c) { rr(g, x - 30 * s, y - 24 * s, 60 * s, 48 * s, 6 * s); g.fillStyle = '#2c3a66'; g.fill(); for (let i = -1; i <= 1; i++) seg(g, [[x + i * 15 * s, y - 24 * s], [x + i * 15 * s, y + 24 * s]], 4 * s, c); }

// s001 — "Millions of people remember Nelson Mandela"  a blueprint crowd, every head holding the same picture
registerShot('s001', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tR = wt('remember', g0, 0.98);
  const cols = 5, rows = 4, z = 1 + 0.05 * t;
  g.save(); g.translate(E.W / 2, E.H * 0.5); g.scale(z, z); g.translate(-E.W / 2, -E.H * 0.5);
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    const k = ease.out(prog(t, 0.05 + (r * cols + i) * 0.03, 0.4 + (r * cols + i) * 0.03)); if (k <= 0) continue;
    const x = E.W / 2 + (i - (cols - 1) / 2) * 200 + (r % 2) * 40 - 20, y = E.H * 0.38 + r * 250;
    g.save(); g.globalAlpha *= k; UI.lineFigure(g, { x, y, s: 0.75, pose: POSES.stand, color: c });
    const kb = ease.outBack(prog(t, tR - 0.1 + ((r + i) % 4) * 0.06, tR + 0.3 + ((r + i) % 4) * 0.06));
    if (kb > 0) { g.translate(x + 50, y - 230); g.scale(kb, kb); circle(g, -34, 46, 8, alpha(ui.cream, 0.8)); rr(g, -50, -40, 100, 76, 30); g.fillStyle = alpha(ui.cream, 0.92); g.fill(); cellIcon(g, 0, -2, 0.75, '#141018'); }
    g.restore();
  }
  g.restore();
  label(g, 'MILLIONS', E.H * 0.1, pop(t, 0.05), ui.cream, V(150, 160));
  label(g, 'REMEMBER...', E.H * 0.18, pop(t, tR), ui.gold, V(120, 130));
} });

// s002 — "dying in prison in the 1980s."  an empty cell at night, a candle, the calendar says 1980s
registerShot('s002', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, t80 = wt('1980s', g0, 1.46), cam = { z: 1.05 + 0.05 * t, x: -10 * t };
  const { GY, CX, M } = cell(g, t, cam);
  layer(g, cam, 1, (g) => {
    rr(g, CX - 470, GY - 140, 330, 60, 10); g.fillStyle = '#3a3040'; g.fill(); seg(g, [[CX - 450, GY - 80], [CX - 450, GY]], 12, '#1a1420'); seg(g, [[CX - 160, GY - 80], [CX - 160, GY]], 12, '#1a1420');   // cot
    rr(g, CX + 160, GY - 150, 160, 24, 6); g.fillStyle = '#4a3428'; g.fill(); seg(g, [[CX + 240, GY - 126], [CX + 240, GY]], 14, '#2a1e18');   // small table
    const fl = 1 + 0.12 * Math.sin(t * 17) + 0.06 * Math.sin(t * 29);
    rr(g, CX + 228, GY - 210, 24, 60, 4); g.fillStyle = '#efe2c4'; g.fill(); glow(g, CX + 240, GY - 230, 240 * fl, '#ffb35a', 0.45); circle(g, CX + 240, GY - 228, 9 * fl, '#fff0c0');
    calendar(g, CX + 30, GY - 640, 180, t < t80 - 0.05 ? '19__' : '1980s');
  });
  bars(g, { z: 1.02 + 0.03 * t, x: -30 * t }, 0.9);
  label(g, 'DIED IN PRISON?', E.H * 0.11, pop(t, 0.1), ui.cream, V(110, 120));
  label(g, 'IN THE 1980s', E.H * 0.19, pop(t, t80), ui.gold, V(120, 130));
} });

// s003 — "He didn't. He died in 2013."  the calendar flips forward to 2013; FALSE MEMORY stamp
registerShot('s003', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tD = wt("didn't.", g0, 0.32), tDied = wt('died', g0, 1.38), t13 = wt('2013.', g0, 1.92);
  blurLayer(g, 8, (g) => cell(g, t, { z: 1.2 }, { mood: 'night' })); veil(g, '#10080e', 0.35);
  const years = ['1980s', '1990', '2000', '2010', '2013'], fk = prog(t, tDied - 0.1, t13), idx = Math.min(4, Math.floor(fk * 4.999));
  const cx = E.W / 2, cy = E.H * 0.47, flip = (fk * 4.999) % 1;
  calendar(g, cx, cy, 520, years[t < tDied - 0.1 ? 0 : idx], { top: idx >= 4 ? '#2a9d8f' : ui.accent });
  if (t > tDied - 0.1 && t < t13) { g.save(); g.globalAlpha *= 1 - flip; g.translate(cx, cy - 312); g.scale(1, 1 - flip); rr(g, -260, 0, 520, 200, 10); g.fillStyle = '#e8e2d6'; g.fill(); g.restore(); }
  if (t < tDied) cross(g, cx, cy + 60, 300, ui.accent, prog(t, tD - 0.05, tD + 0.3));
  if (t > t13) glow(g, cx, cy, 420, ui.gold, 0.25 * pop(t, t13));
  stamp(g, cx + 40, cy + 360, 'FALSE MEMORY', prog(t, t13 + 0.45, t13 + 0.6), ui.accent, -0.12);
  if (t > t13 + 0.55 && t < t13 + 0.95) FX.rings(g, cx, cy + 360, t - t13 - 0.55, { count: 2, r0: 120, r1: 460, speed: 2.5, color: ui.accent, a: 0.6 });
  label(g, "HE DIDN'T", E.H * 0.1, pop(t, tD) * (1 - prog(t, tDied - 0.2, tDied)), ui.accent, V(140, 150));
  label(g, 'DIED IN 2013', E.H * 0.1, pop(t, t13), ui.gold, V(130, 140));
} });

// s004 — "It's called the Mandela Effect."  title card
registerShot('s004', { draw(g, t, info) {
  const ui = S().ui;
  blurLayer(g, 12, (g) => room(g, t, { z: 1.25 }, { mood: 'interiorCool' })); veil(g, '#100812', 0.5);
  const k = ease.out(prog(t, 0.2, 0.9)); glow(g, E.W / 2, E.H * 0.62, 420, ui.gold, 0.25 * k);
  for (let i = 0; i < 3; i++) { const a = t * 0.6 + i * 2.1, r = 260 + i * 40; g.save(); g.globalAlpha *= 0.5 * k; memoryPic(g, E.W / 2 + Math.cos(a) * r - 80, E.H * 0.62 + Math.sin(a) * r * 0.5 - 60, 160, 120, i !== 1); g.restore(); }
  UI.titleCard(g, t, { lines: ["IT'S CALLED", 'THE MANDELA EFFECT'], dur: info.dur, y: E.H * 0.3 });
} });

// s005 — "And it might be messing with your memory too."  you, with a glitching memory above your head
registerShot('s005', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tM = wt('memory', g0, 1.39), cam = { z: 1.08 + 0.04 * t, x: -40 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' }), x = E.W / 2 - 40;
  layer(g, cam, 1, (g) => drawFigure(g, { x, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(t < tM ? POSES.think : POSES.handsOnHead, t), expr: t < tM ? 'thinking' : 'worried', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false }));
  const k = ease.outBack(prog(t, 0.15, 0.6)), bx = E.W / 2 + 60, by = E.H * 0.33;
  if (k > 0) { g.save(); g.translate(bx, by); g.scale(k, k);
    circle(g, -150, 250, 18, alpha(ui.cream, 0.9)); circle(g, -110, 200, 28, alpha(ui.cream, 0.9));
    rr(g, -300, -200, 600, 400, 60); g.fillStyle = alpha(ui.cream, 0.95); g.fill();
    const gl = prog(t, tM - 0.2, tM + 0.1), rd = rng(Math.floor(t * 12));
    for (let i = 0; i < 8; i++) { const sh = gl > 0 && rd() > 0.45 ? (rd() - 0.5) * 120 * gl : 0; g.save(); g.beginPath(); g.rect(-260, -165 + i * 41.25, 520, 41.25); g.clip(); memoryPic(g, -260 + sh, -165, 520, 330, true); g.restore(); }
    if (gl > 0) { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { g.fillStyle = alpha(i === 0 ? '#ff3a6a' : '#3ad0ff', 0.25 * gl); g.fillRect(-260 + (rd() - 0.5) * 40, -165 + rd() * 300, 520, 14); } }
    g.restore(); }
  label(g, 'YOUR MEMORY TOO?', E.H * 0.1, pop(t, tM), ui.gold, V(110, 120));
} });
