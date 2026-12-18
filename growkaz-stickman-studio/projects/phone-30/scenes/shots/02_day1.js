// shots/02_day1.js — Day 1: the reach, the phantom buzz, the confused face, the survey.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, rr, seg, circle, glow, alpha, shade, text } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { wt, pop, label, card } from '../sets/_fx.js';
import { YOU } from '../cast.js';

const SIT_REACH = { ...POSES.sit, eF: [42, -118], hF: [84, -100] };

// s004 — "Day one, your hand keeps reaching for it."
registerShot('s004', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.06 + 0.04 * t, x: -60 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), x = E.W / 2 - 300;
  layer(g, cam, 1, (g) => {
    const tx = E.W / 2 + 60, ty = GY - 120;                                                 // coffee table with an empty spot
    rr(g, tx - 160, ty, 320, 18, 8); g.fillStyle = shade(M.wall, -0.5); g.fill(); seg(g, [[tx - 130, ty + 18], [tx - 130, GY]], 10, shade(M.wall, -0.6)); seg(g, [[tx + 130, ty + 18], [tx + 130, GY]], 10, shade(M.wall, -0.6));
    g.save(); g.setLineDash([10, 8]); rr(g, tx - 30, ty - 12, 70, 12, 4); g.strokeStyle = alpha(ui.cream, 0.5); g.lineWidth = 3; g.stroke(); g.restore();
    const keys = [[0, POSES.sit], [0.35, SIT_REACH], [0.9, POSES.sit], [1.3, SIT_REACH], [1.85, POSES.sit], [2.25, SIT_REACH]];
    drawFigure(g, { x, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: breathe(posesAt(t, keys, 0.25), t), expr: 'nervous', look: [0.8, 0.5], rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false });
    [0.45, 1.4, 2.35].forEach((tm) => { const k = pop(t, tm) * (1 - prog(t, tm + 0.35, tm + 0.55)); if (k > 0) text(g, '?', tx + 20, ty - 90, { size: 90 * k, color: ui.gold, glow: 20, glowColor: alpha(ui.gold, 0.7), weight: 900 }); });
  });
  card(g, 'DAY 1', prog(t, wt('day', g0, 0.12) - 0.05, wt('day', g0, 0.12) + 0.35), ui.gold);
  label(g, 'REACHING...', E.H * 0.2, pop(t, wt('reaching', g0, 1.66)), ui.cream, V(100, 110));
  FX.dust(g, t, { count: 24, color: '#ffe2b0', a: 0.3 });
} });

// s005 — "You might even feel it buzz in your pocket"  close-up: an empty pocket that seems to vibrate
registerShot('s005', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tB = wt('buzz', g0, 0.97), M = mood('interiorWarm');
  blurLayer(g, 14, (g) => room(g, t, { z: 1.6, y: 200 }, { mood: 'interiorWarm' })); veil(g, '#0e0810', 0.4);
  const jx = t > tB ? Math.sin(t * 90) * 5 * (1 - prog(t, tB + 0.4, tB + 0.9)) : 0, cx = E.W / 2 + jx, cy = E.H * 0.5;
  rr(g, cx - 330, cy - 520, 660, 1100, 60); g.fillStyle = '#2b3a5c'; g.fill();                       // jeans
  g.strokeStyle = 'rgba(255,220,150,.45)'; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(cx - 200, cy - 300); g.quadraticCurveTo(cx - 40, cy - 120, cx + 220, cy - 260); g.stroke(); g.setLineDash([]);
  seg(g, [[cx - 200, cy - 300], [cx - 210, cy + 260]], 5, 'rgba(255,220,150,.3)');
  if (t > tB - 0.1) { const a = 0.35 + 0.3 * Math.abs(Math.sin(t * 12)); g.save(); g.setLineDash([14, 12]); rr(g, cx - 110, cy - 170, 220, 380, 30); g.strokeStyle = alpha('#9fd8ff', a); g.lineWidth = 6; g.stroke(); g.restore();
    FX.rings(g, cx, cy, t, { count: 3, r0: 160, r1: 420, speed: 1.6, color: '#9fd8ff', a: 0.55 });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) seg(g, [[cx + s * (150 + i * 30), cy - 40 + i * 40], [cx + s * (190 + i * 30), cy - 60 + i * 40]], 6, alpha('#9fd8ff', 0.7)); }
  label(g, 'BZZZ?', E.H * 0.15, pop(t, tB), '#9fd8ff', V(150, 170));
} });

// s006 — "when it isn't there."  giant face, surprised then confused
registerShot('s006', { draw(g, t, info) {
  const g0 = info.shot.start, tI = wt('isn', g0, 0.43), M = mood('interiorWarm');
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: -120, y: -200 }, { mood: 'interiorWarm' })); veil(g, '#0e0810', 0.4);
  const r = V(300, 350) * (1 + 0.04 * t);
  bigFace(g, E.W / 2, E.H * 0.5, r, { outfit: YOU, expr: t < tI ? 'surprised' : 'confused', look: [0, 0.8], rimColor: M.rim, rimSide: 1, blink: (t % 2.4) > 2.3 });
  FX.rings(g, E.W / 2, E.H * 0.95, t, { count: 2, r0: 80, r1: 260, speed: 1.4, color: '#9fd8ff', a: 0.4 * (1 - prog(t, tI, tI + 0.6)) });
} });

// s007 — "Surveys suggest most phone users have felt that phantom buzz."  blueprint crowd; most of them buzz
registerShot('s007', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tM = wt('most', g0, 0.68), tP = wt('phantom', g0, 2.56);
  const xs = [0.17, 0.39, 0.61, 0.83], ys = [0.36, 0.52, 0.68], buzzing = [0, 1, 2, 4, 5, 7, 8, 9, 10];
  let k = 0;
  ys.forEach((yy, r) => xs.forEach((xx, cI) => {
    const i = r * 4 + cI, x = E.W * xx, y = E.H * yy + 70, order = buzzing.indexOf(i), on = order >= 0 && t > tM + order * 0.12;
    UI.lineFigure(g, { x, y, s: 0.62, pose: POSES.stand, color: alpha(on ? ui.gold : c, on ? 1 : 0.6) });
    if (on) FX.rings(g, x + 10, y - 60, t + i * 0.2, { count: 2, r0: 20, r1: 80, speed: 1.6, color: ui.gold, a: 0.6 }); k++;
  }));
  label(g, 'MOST USERS', E.H * 0.12, pop(t, tM), ui.gold, V(120, 130));
  label(g, 'PHANTOM BUZZ', E.H * 0.2, pop(t, tP), '#9fd8ff', V(110, 120));
} });
