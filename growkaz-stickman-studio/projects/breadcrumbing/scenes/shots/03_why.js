// shots/03_why.js — why it works (unpredictable rewards), waiting for the next message, the brain on alert, the cost, the study.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, glow, alpha, shade, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { crumb } from '../sets/trail.js';
import { wt, pop, label, brainIcon } from '../sets/_fx.js';
import { YOU } from '../cast.js';

// s010 — "Why does it work?"
registerShot('s010', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tW = wt('why', info.shot.start, 0.15);
  UI.lineFigure(g, { x: E.W / 2, y: E.H * 0.72, s: 1.9, pose: POSES.think, color: alpha(c, 0.95) });
  const k = pop(t, tW); if (k > 0) { glow(g, E.W / 2, E.H * 0.3, 360, ui.gold, 0.3 * k); label(g, 'WHY?', E.H * 0.3, k, ui.gold, V(200, 240)); }
} });

// s011 — "Because unpredictable rewards are powerful."  random notifications on a timeline, the brain lights up each time
registerShot('s011', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, dur = info.dur;
  const tU = wt('unpredictable', g0, 0.41), tR = wt('rewards', g0, 1.05), times = [0.3, 0.55, 1.35, 1.55, 2.25], y = E.H * 0.62, x0 = 90, x1 = E.W - 90;
  seg(g, [[x0, y], [x1, y]], 3, alpha(c, 0.5)); const px = lerp(x0, x1, clamp(t / dur)); circle(g, px, y, 10, c);
  let flash = 0;
  times.forEach((tm) => { const k = pop(t, tm); if (k <= 0) return; const x = lerp(x0, x1, tm / dur);
    seg(g, [[x, y], [x, y - 90]], 3, alpha(ui.gold, 0.6)); rr(g, x - 40 * k, y - 160 - 28 * k, 80 * k, 56 * k, 28 * k); g.fillStyle = ui.gold; g.fill(); glow(g, x, y - 160, 90, ui.gold, 0.5 * k);
    flash = Math.max(flash, 1 - clamp((t - tm) / 0.35)); });
  const bc = flash > 0.05 ? ui.gold : alpha(c, 0.7); glow(g, E.W / 2, E.H * 0.4, 300, ui.gold, 0.45 * flash);
  brainIcon(g, E.W / 2, E.H * 0.4, V(140, 170) * (1 + 0.08 * flash), bc);
  label(g, 'UNPREDICTABLE', E.H * 0.12, pop(t, tU), ui.cream, V(92, 100));
  label(g, 'REWARDS', E.H * 0.2, pop(t, tR), ui.gold, V(110, 124));
} });

// s012 — "When you never know when the next message is coming,"  checking the dark phone again and again, clock racing
registerShot('s012', { draw(g, t, info) {
  const cam = { z: 1.04 + 0.05 * ease.inOut(t / info.dur), x: -10 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' });
  layer(g, cam, 0.8, (g) => FX.clock(g, E.W / 2 + 230, GY - 700, 46, 1 * 3600 + t * 1800, { face: '#efe6f0' }));
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 90, y: GY, s: 2.3, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.phone], [0.8, POSES.relaxed], [1.5, POSES.phone], [2.3, POSES.relaxed], [2.8, POSES.phone]]), t, 1, 3), expr: 'worried', prop: 'phone', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, blink: (t % 2.7) > 2.6 }));
  FX.dust(g, t, { count: 24, color: '#d8c8ff', a: 0.3 });
} });

// s013 — "your brain stays on alert, waiting for it."  brain pulsing with alarm rings
registerShot('s013', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, g0 = info.shot.start, tA = wt('alert', g0, 1.21), tW = wt('waiting', g0, 1.95), cx = E.W / 2, cy = E.H * 0.45;
  const beat = 0.5 + 0.5 * Math.sin(t * 9);
  FX.rings(g, cx, cy, t, { count: 4, r0: 200, r1: 520, speed: 1.1, color: ui.accent, a: 0.6, w: 4 });
  glow(g, cx, cy, 380, ui.accent, 0.25 + 0.2 * beat);
  brainIcon(g, cx, cy, V(170, 200) * (1 + 0.04 * beat), ui.accent, 8);
  label(g, 'ON ALERT', E.H * 0.15, pop(t, tA), ui.accent);
  const kw = pop(t, tW); if (kw > 0) { const dots = '.'.repeat(1 + Math.floor(t * 3) % 3); label(g, 'WAITING' + dots, E.H * 0.72, kw, ui.cream, V(90, 100)); }
} });

// s014 — "And it costs you."  sad face, crumbs drifting away into the dark
registerShot('s014', { draw(g, t, info) {
  const M = mood('interiorCool');
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: 80, y: -180 }, { mood: 'interiorCool' })); veil(g, '#08060e', 0.5);
  const r = V(300, 350) * (1 + 0.04 * t), cy = E.H * 0.5;
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: 'sad', look: [0, 0.5], rimColor: M.rim, rimSide: -1 });
  const rd = rng(6); for (let i = 0; i < 14; i++) { const x = rd() * E.W, y0 = rd() * E.H * 0.7; crumb(g, x, y0 + t * 120, 5 + rd() * 6, 0.6 * (1 - prog(t, 0, info.dur))); }
} });

// s015 — "One 2020 study linked being breadcrumbed to more loneliness and helplessness."  study card over a lonely room
registerShot('s015', { draw(g, t, info) {
  const ui = S().ui, g0 = info.shot.start, tS = wt('study', g0, 0.81), tL = wt('loneliness', g0, 3.23), tH = wt('helplessness', g0, 4.07);
  blurLayer(g, 10, (g) => { const R = room(g, t, { z: 1.1 }, { mood: 'interiorCool' });
    layer(g, { z: 1.1 }, 1, (g) => drawFigure(g, { x: E.W / 2 - 120, y: R.GY, s: 2.1, facing: 1, outfit: YOU, pose: POSES.sad, expr: 'sad', rim: { color: R.M.rim, dir: [1, -0.4], w: 5 } })); });
  veil(g, '#08060e', 0.45);
  const k = ease.out(prog(t, 0.1, 0.5)); if (k <= 0) return;
  const cw = 920, ch = 820, cx = (E.W - cw) / 2, cy = E.H * 0.2;
  g.save(); g.globalAlpha *= k; g.translate(0, (1 - k) * 40);
  rr(g, cx, cy, cw, ch, 32); g.fillStyle = ui.card; g.fill(); g.strokeStyle = ui.cardLine; g.lineWidth = 3; g.stroke();
  text(g, '2020 STUDY', cx + 70, cy + 110, { size: 80, color: ui.gold, weight: 900, align: 'left', alpha: clamp(pop(t, tS)) });
  text(g, 'PEOPLE WHO WERE BREADCRUMBED', cx + 72, cy + 190, { size: 30, color: ui.sub, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
  [['LONELINESS', tL], ['HELPLESSNESS', tH]].forEach(([str, tm], i) => {     // direction only: the study reports a link, no magnitudes shown
    const y = cy + 380 + i * 220, a = clamp(pop(t, tm));
    text(g, str, cx + 70, y, { size: 58, color: ui.text, font: FONTS.ui, weight: 900, align: 'left', alpha: Math.max(0.3, a) });
    if (a > 0) { const ax = cx + cw - 130, ay = y + 10; glow(g, ax, ay - 10, 120, ui.accent, 0.4 * a); g.fillStyle = ui.accent; g.beginPath(); g.moveTo(ax, ay - 60 * a); g.lineTo(ax + 48, ay + 20); g.lineTo(ax - 48, ay + 20); g.closePath(); g.fill(); }
  });
  g.restore();
} });
