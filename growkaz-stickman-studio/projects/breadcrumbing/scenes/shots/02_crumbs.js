// shots/02_crumbs.js — a like, "hey stranger" at midnight, the plan that never happens, crumbs of attention, following the trail.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, glow, alpha, shade, linGrad, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { room } from '../sets/room.js';
import { trail, trailGround, crumb } from '../sets/trail.js';
import { phone, chatBubble } from '../sets/phone.js';
import { heart } from '../sets/_util.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, THEM } from '../cast.js';

const bg = (g, t) => { blurLayer(g, 14, (g) => room(g, t, { z: 1.4 }, { mood: 'interiorCool' })); veil(g, '#08060e', 0.5); };
const PW = 600, PH = 1060, PY = () => E.H * 0.47;

// s005 — "A like on your story."
registerShot('s005', { draw(g, t, info) {
  const M = mood('interiorCool'), ui = S().ui, D = mood('dusk'), tL = wt('like', info.shot.start, 0.23);
  bg(g, t);
  g.save(); g.translate(E.W / 2, PY()); g.scale(1 + 0.03 * t, 1 + 0.03 * t); g.translate(-E.W / 2, -PY());
  phone(g, E.W / 2, PY(), PW, PH, M, (g, x, y, w, h) => {
    g.fillStyle = linGrad(g, 0, y, 0, y + h, D.sky); g.fillRect(x, y, w, h);
    FX.sun(g, x + w / 2, y + h * 0.5, 70, '#fff3dc', D.key, 4);
    FX.hills(g, { y: y + h * 0.72, amp: 60, color: shade(D.wall, -0.4), seed: 2 });
    for (let i = 0; i < 3; i++) { rr(g, x + 30 + i * (w - 60) / 3, y + 80, (w - 60) / 3 - 10, 6, 3); g.fillStyle = `rgba(255,255,255,${i === 0 ? 0.9 : 0.4})`; g.fill(); }
    const k = pop(t, tL); if (k > 0) { glow(g, x + w / 2, y + h * 0.62, 300 * k, ui.accent, 0.5); heart(g, x + w / 2, y + h * 0.62, 120 * k, ui.accent);
      text(g, 'liked your story', x + w / 2, y + h * 0.82, { size: 40, color: '#ffffff', font: FONTS.ui, weight: 900, alpha: clamp(k) }); }
  });
  g.restore();
  FX.dust(g, t, { count: 20, color: '#d8c8ff', a: 0.25 });
} });

// s006 — "A 'hey stranger' at midnight."
registerShot('s006', { draw(g, t, info) {
  const M = mood('interiorCool'), ui = S().ui, g0 = info.shot.start, tH = wt('hey', g0, 0.23), tM = wt('midnight', g0, 1.57);
  bg(g, t);
  phone(g, E.W / 2, PY() + 40, PW, PH, M, (g, x, y, w, h) => {
    rr(g, x, y + 70, w, 90, 0); g.fillStyle = 'rgba(255,255,255,.06)'; g.fill();
    circle(g, x + 70, y + 115, 26, shade(M.wall, 0.2)); text(g, '?', x + 70, y + 117, { size: 34, color: '#ffffff', font: FONTS.ui, weight: 900 });
    chatBubble(g, x + 40, y + h * 0.5, 'hey stranger', -1, 'rgba(255,255,255,.22)', pop(t, tH));
  }, { time: '12:00 AM' });
  const k = pop(t, tM); if (k > 0) { FX.moon(g, E.W - 170, E.H * 0.1, 46 * clamp(k)); label(g, '12:00 AM', E.H * 0.1, k, ui.cream, V(100, 110)); }
} });

// s007 — "A plan that never happens."  dinner card gets crossed out
registerShot('s007', { draw(g, t, info) {
  const M = mood('interiorCool'), ui = S().ui, tN = wt('never', info.shot.start, 0.93), dead = prog(t, tN, tN + 0.3);
  bg(g, t);
  phone(g, E.W / 2, PY() + 40, PW, PH, M, (g, x, y, w, h) => {
    const cx = x + 50, cy = y + h * 0.34, cw = w - 100, k = pop(t, 0.1);
    g.save(); g.globalAlpha *= clamp(k) * (1 - 0.5 * dead);
    rr(g, cx, cy, cw, 320, 30); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill();
    text(g, 'FRIDAY · 8 PM', cx + cw / 2, cy + 90, { size: 40, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 });
    text(g, 'DINNER?', cx + cw / 2, cy + 200, { size: 84, color: ui.gold, weight: 900 });
    g.restore();
    if (dead > 0) seg(g, [[cx + 30, cy + 200], [cx + 30 + (cw - 60) * ease.out(dead), cy + 200]], 12, ui.accent);
    const kx = pop(t, tN + 0.3); if (kx > 0) { const X = cx + cw / 2, Y = cy + 470, s = 70 * kx; seg(g, [[X - s, Y - s], [X + s, Y + s]], 18, ui.accent); seg(g, [[X + s, Y - s], [X - s, Y + s]], 18, ui.accent); glow(g, X, Y, 200, ui.accent, 0.3 * kx); }
  });
} });

// s008 — "Small crumbs of attention,"  crumbs (some heart-shaped) fall and scatter on the dark path
registerShot('s008', { draw(g, t, info) {
  const GY = trailGround(), cam = { z: 2.1 + 0.08 * t, y: GY - E.H / 2 + 20 }, ui = S().ui, tA = wt('attention', info.shot.start, 1.01);
  trail(g, t, cam);
  layer(g, cam, 1, (g) => {
    const rd = rng(9);
    for (let i = 0; i < 16; i++) { const x = E.W / 2 + (rd() - 0.5) * 460, ly = GY + 8 + rd() * 30, st = 0.05 + i * 0.08 + rd() * 0.1, k = prog(t, st, st + 0.4);
      if (k <= 0) continue; const y = lerp(GY - 520, ly, ease.in(k));
      if (i % 4 === 1) { glow(g, x, y, 40, ui.accent, 0.5); heart(g, x, y, 11, ui.accent); } else crumb(g, x, y, 6 + (i % 3) * 2, 1); }
  });
  label(g, 'ATTENTION', E.H * 0.2, pop(t, tA), ui.gold);
} });

// s009 — "scattered just often enough to keep you following the trail."  YOU follows the crumbs; THEM far ahead
registerShot('s009', { draw(g, t, info) {
  const s = 1.7, sp = 160 * s, x0 = E.W * 0.3, yx = x0 + t * sp, cam = { x: t * sp, z: 1.05 };
  const { GY, M } = trail(g, t, cam);
  layer(g, cam, 1, (g) => {
    for (let i = 0; i < 36; i++) { if (i % 5 === 3) continue; const cx = x0 + 80 + i * 150 + (i % 4 === 2 ? 70 : 0); crumb(g, cx, GY + 18 + (i % 3) * 5, 7, 1 - 0.6 * prog(yx - cx, 0, 60)); }
    drawFigure(g, { x: yx + 640, y: GY, s: 1.35, facing: 1, outfit: THEM, pose: walkPose(t * 2 * Math.PI * 0.9 + 1), expr: 'neutral', alpha: 0.75, rim: { color: M.rim, dir: [1, -0.5], w: 3 } });
    drawFigure(g, { x: yx, y: GY, s, facing: 1, outfit: YOU, pose: walkPose(t * 2 * Math.PI * 0.9), expr: 'worried', look: [0.4, 0.5], rim: { color: M.rim, dir: [1, -0.5], w: 5 } });
  });
  FX.dust(g, t, { count: 20, color: '#ffffff', a: 0.2 });
} });
