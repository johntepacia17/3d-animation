// shots/03_week.js — Week 1 boredom and the spark, Day 30 sunset, the Facebook study, a little happier.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, glow, alpha, shade, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { room } from '../sets/room.js';
import { trail } from '../sets/trail.js';
import { phone } from '../sets/phone.js';
import { heart } from '../sets/_util.js';
import { wt, pop, label, card } from '../sets/_fx.js';
import { YOU, FRIEND } from '../cast.js';

// s008 — "Week one, boredom comes back."
registerShot('s008', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.05 + 0.04 * t, x: -60 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' });
  layer(g, cam, 0.8, (g) => FX.clock(g, E.W / 2 + 120, GY - 700, 50, 14 * 3600 + t * 2400, { face: '#efe6f0' }));
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 300, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: breathe(POSES.sitBack, t, 0.6), expr: 'sleepy', look: [0.3, -0.8], rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false }));
  card(g, 'WEEK 1', prog(t, wt('week', g0, 0.1) - 0.05, wt('week', g0, 0.1) + 0.35), ui.gold);
  label(g, 'BOREDOM', E.H * 0.2, pop(t, wt('boredom', g0, 1.3)), ui.cream, V(140, 150));
  FX.dust(g, t, { count: 30, color: '#d8c8ff', a: 0.3 });
} });

// s009 — "And that's not all bad."  you sit up; a small spark
registerShot('s009', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.12 + 0.03 * t, x: -120 }, tN = wt('not', g0, 0.44);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), x = E.W / 2 - 300;
  layer(g, cam, 1, (g) => { drawFigure(g, { x, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.sitBack], [0.25, POSES.sit]]), t), expr: t < tN ? 'neutral' : 'smile', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false });
    const k = pop(t, tN); if (k > 0) { glow(g, x + 20, GY - 560, 160, ui.gold, 0.5 * k); FX.sparkle(g, x + 20, GY - 560, 60 * k, '#ffffff', 0.9); } });
  label(g, 'NOT ALL BAD', E.H * 0.16, pop(t, tN), ui.gold, V(130, 140));
} });

// s010 — "Some research suggests boredom can spark creative thinking."  sketching at a desk, ideas float up
function bulb(g, x, y, r, a) { glow(g, x, y, r * 3, '#ffd27a', 0.6 * a); circle(g, x, y, r, alpha('#fff4c8', a)); rr(g, x - r * 0.45, y + r * 0.85, r * 0.9, r * 0.5, 4); g.fillStyle = alpha('#8a8fa0', a); g.fill(); }
registerShot('s010', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tS = wt('spark', g0, 2.06), tC = wt('creative', g0, 2.38), cam = { z: 1.08 + 0.04 * t, x: 20 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), dx = E.W / 2 + 60, top = GY - 230, x = E.W / 2 - 170;
  layer(g, cam, 1, (g) => {
    g.save(); g.translate(x - 30, 0); g.scale(-1, 1); FX.chair(g, 0, GY, 1.9, shade(M.wall, -0.5)); g.restore();
    drawFigure(g, { x, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: { ...POSES.sit, eF: [44, -126], hF: [84 + Math.sin(t * 9) * 8, -142 + Math.cos(t * 11) * 4] }, expr: t < tS ? 'thinking' : 'joy', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false });
    rr(g, dx - 200, top, 400, 22, 8); g.fillStyle = shade(M.wall, -0.45); g.fill(); seg(g, [[dx - 170, top + 22], [dx - 170, GY]], 12, shade(M.wall, -0.6)); seg(g, [[dx + 170, top + 22], [dx + 170, GY]], 12, shade(M.wall, -0.6));
    rr(g, dx - 100, top - 8, 180, 10, 3); g.fillStyle = '#f4eee4'; g.fill();
    const rd = rng(4);
    for (let i = 0; i < 7; i++) { const st = tS + 0.15 * i, k = prog(t, st, st + 1.6); if (k <= 0) continue; const px = dx - 40 + (rd() - 0.5) * 360, py = top - 40 - k * 520, a = 1 - prog(k, 0.75, 1);
      g.save(); g.globalAlpha = a; const col = [ui.gold, ui.accent, '#9fd8ff'][i % 3];
      if (i % 3 === 0) { const pts = []; for (let j = 0; j < 10; j++) { const rr2 = j % 2 ? 16 : 36, an = (j / 10) * Math.PI * 2 + t; pts.push([px + Math.cos(an) * rr2, py + Math.sin(an) * rr2]); } g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); pts.forEach((p, j) => (j ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.stroke(); }
      else if (i % 3 === 1) { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); for (let j = 0; j < 40; j++) { const an = j * 0.35, rr2 = j * 0.9; g.lineTo(px + Math.cos(an) * rr2, py + Math.sin(an) * rr2); } g.stroke(); }
      else heart(g, px, py, 22, col); g.restore(); }
    const kb = pop(t, tS); if (kb > 0) bulb(g, x + 30, GY - 600, 46 * kb, clamp(kb));
  });
  label(g, 'CREATIVE THINKING', E.H * 0.14, pop(t, tC), ui.gold, V(100, 110));
  FX.dust(g, t, { count: 26, color: '#ffe2b0', a: 0.35 });
} });

// s011 — "Day thirty, your evenings feel longer."  sunset walk with a friend
registerShot('s011', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, s = 1.8, sp = 140 * s, x0 = E.W * 0.32, xx = x0 + t * sp, cam = { x: t * sp, z: 1.05 };
  const { GY, M } = trail(g, t, cam, { mood: 'golden', sunset: true });
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: xx + 230, y: GY, s, facing: 1, outfit: FRIEND, pose: walkPose(t * 2 * Math.PI * 0.8 + 1), expr: 'happy', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    drawFigure(g, { x: xx, y: GY, s, facing: 1, outfit: YOU, pose: walkPose(t * 2 * Math.PI * 0.8), expr: 'happy', look: [0.6, -0.1], rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
  });
  card(g, 'DAY 30', prog(t, wt('day', g0, 0.13) - 0.05, wt('day', g0, 0.13) + 0.35), ui.gold);
  label(g, 'LONGER EVENINGS', E.H * 0.2, pop(t, wt('evenings', g0, 1.37)), ui.cream, V(110, 120));
  FX.dust(g, t, { count: 30, color: '#ffe2b0', a: 0.4 });
} });

// s012 — "In one study, people who quit Facebook for four weeks"  a social app switched off, a 4-week calendar
registerShot('s012', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, M = mood('golden'), tS = wt('study', g0, 0.62), tQ = wt('quit', g0, 1.72), tF = wt('four', g0, 2.6);
  blurLayer(g, 14, (g) => trail(g, t, { z: 1.4 }, { mood: 'golden', sunset: true })); veil(g, '#14080a', 0.45);
  phone(g, E.W / 2, E.H * 0.52, 600, 1000, M, (g, x, y, w, h) => {
    g.fillStyle = '#1c1420'; g.fillRect(x, y, w, h);
    const cols = ['#9fd8ff', '#f29ac0', '#ffd27a', '#7cff9b', '#3b5bdb', '#ff8a5a', '#b48cff', '#5fe3ff', '#ffe9a8'];
    for (let i = 0; i < 9; i++) { const cx = x + 110 + (i % 3) * 190, cy = y + 170 + Math.floor(i / 3) * 210, fb = i === 4, off = fb ? prog(t, tQ, tQ + 0.35) : 0;
      rr(g, cx - 65, cy - 65, 130, 130, 30); g.fillStyle = fb ? alpha(cols[i], 1 - 0.75 * off) : alpha(cols[i], 0.75); g.fill();
      if (fb) { text(g, 'FACEBOOK', cx, cy + 92, { size: 26, color: '#ffffff', font: FONTS.ui, weight: 900, alpha: 0.9 }); if (off > 0) { text(g, 'OFF', cx, cy, { size: 52 * ease.outBack(off), color: '#ffffff', font: FONTS.ui, weight: 900 }); seg(g, [[cx - 70, cy + 70], [cx + 70, cy - 70]], 10, alpha(ui.accent, off)); } } }
    const kc = pop(t, tF); if (kc > 0) { const cy = y + h - 210; for (let wk = 0; wk < 4; wk++) { const bx = x + 70 + wk * 120, a = clamp((t - tF - wk * 0.12) / 0.2); rr(g, bx, cy, 100, 80, 14); g.fillStyle = alpha(ui.gold, 0.85 * a); g.fill(); text(g, 'W' + (wk + 1), bx + 50, cy + 42, { size: 34, color: '#1c1420', font: FONTS.ui, weight: 900, alpha: a }); } }
  }, { time: '7:30 PM' });
  label(g, 'ONE STUDY', E.H * 0.09, pop(t, tS), ui.cream, V(110, 120));
  label(g, '4 WEEKS OFF', E.H * 0.9, pop(t, tF), ui.gold, V(90, 100));
} });

// s013 — "reported feeling a little happier."  on a bench at sunset; a meter ticks up — only a little
registerShot('s013', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tL = wt('little', g0, 1.08), tH = wt('happier', g0, 1.26), cam = { z: 1.15 + 0.04 * t, x: 0 };
  const { GY, M } = trail(g, t, cam, { mood: 'golden', sunset: true });
  layer(g, cam, 1, (g) => {
    rr(g, E.W / 2 - 260, GY - 130, 520, 26, 8); g.fillStyle = '#4a2e22'; g.fill(); rr(g, E.W / 2 - 260, GY - 240, 520, 20, 8); g.fill();
    for (const s of [-1, 1]) seg(g, [[E.W / 2 + s * 220, GY - 104], [E.W / 2 + s * 220, GY]], 12, '#3a2218');
    drawFigure(g, { x: E.W / 2 - 130, y: GY - 30, s: 1.9, facing: 1, outfit: YOU, pose: breathe(POSES.sit, t), expr: t < tL ? 'smile' : 'joy', rim: { color: M.rim, dir: [0.6, -0.8], w: 5 }, shadow: false });
    drawFigure(g, { x: E.W / 2 + 130, y: GY - 30, s: 1.9, facing: -1, outfit: FRIEND, pose: breathe(POSES.sit, t, 1, 2), expr: 'happy', rim: { color: M.rim, dir: [-0.6, -0.8], w: 5 }, shadow: false });
  });
  const k = clamp(pop(t, tL)), fill = lerp(0.52, 0.62, ease.out(prog(t, tH, tH + 0.8))), bx = 140, by = E.H * 0.26, bw = E.W - 280;
  g.save(); g.globalAlpha = k; text(g, 'WELL-BEING', bx, by - 40, { size: 40, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 3 });
  rr(g, bx, by, bw, 34, 17); g.fillStyle = 'rgba(255,255,255,.15)'; g.fill(); rr(g, bx, by, bw * fill, 34, 17); g.fillStyle = ui.gold; g.fill(); glow(g, bx + bw * fill, by + 17, 60, ui.gold, 0.6); g.restore();
  label(g, 'A LITTLE HAPPIER', E.H * 0.12, pop(t, tL), ui.gold, V(110, 120));
  FX.dust(g, t, { count: 30, color: '#ffe2b0', a: 0.4 });
} });
