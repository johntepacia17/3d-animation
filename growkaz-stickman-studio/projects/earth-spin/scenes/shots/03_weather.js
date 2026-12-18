// shots/03_weather.js — the weather, Coriolis spiral, 2X, storm, Earth holds, days/weight/weather, end screen.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, clamp, lerp, seg, circle, ring, rr, glow, alpha, shade, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { globe, space } from '../sets/globe.js';
import { stormSet } from '../sets/land.js';
import { whiteFlash } from '../sets/_util.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, CAST } from '../cast.js';

// s015 — "And the weather?"  YOU looks up at gathering clouds
registerShot('s015', { draw(g, t, info) {
  const M = mood('storm');
  blurLayer(g, 12, (g) => stormSet(g, t, { z: 1.4, y: -250 })); veil(g, '#050a16', 0.35);
  const r = V(300, 340) * (1 + 0.04 * t);
  bigFace(g, E.W / 2, E.H * 0.55, r, { outfit: YOU, expr: 'thinking', look: [0.3, -0.9], rimColor: M.rim, rimSide: 1, blink: (t % 2.8) > 2.7 });
} });

// hurricane seen from above: cloud spiral arms
function hurricane(g, cx, cy, R, spin, a = 1) {
  const rd = rng(3);
  glow(g, cx, cy, R * 1.2, '#cfe8ff', 0.18 * a);
  for (let arm = 0; arm < 4; arm++) for (let i = 0; i < 70; i++) {
    const u = i / 70, ang = spin + arm * (Math.PI / 2) + u * 5.2, rad = R * (0.12 + u * 0.95), w = 26 * (1 - u * 0.6) * (0.7 + rd() * 0.6);
    circle(g, cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.92, w, alpha('#eef6ff', (0.55 - u * 0.4) * a));
  }
  circle(g, cx, cy, R * 0.09, '#0b1a2e'); ring(g, cx, cy, R * 0.09, 6, alpha('#ffffff', 0.5 * a));
}
function oceanTop(g, t) { backdrop(g, ['#0b2a4a', '#123c64', '#0b2a4a']); const rd = rng(9); for (let i = 0; i < 40; i++) { const x = rd() * E.W, y = rd() * E.H; seg(g, [[x, y], [x + 60, y + Math.sin(t + i) * 6]], 3, alpha('#5aa8d8', 0.18)); } }

// s016 — "The Coriolis effect, the force that twists winds into hurricanes,"
registerShot('s016', { draw(g, t, info) {
  oceanTop(g, t); const ui = S().ui, g0 = info.shot.start, tC = wt('coriolis', g0, 0.34), tH = wt('hurricanes', g0, 3.42);
  const cx = E.W / 2, cy = E.H * 0.5, form = ease.out(prog(t, 0.2, 2.6));
  hurricane(g, cx, cy, 420 * (0.6 + 0.4 * form), -t * 0.9, form);
  for (let i = 0; i < 6; i++) { const a0 = (i / 6) * Math.PI * 2 - t * 0.9, r0 = 520; g.strokeStyle = alpha(ui.gold, 0.8 * form); g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, r0, a0, a0 + 0.5); g.stroke();
    const ex = cx + Math.cos(a0) * r0, ey = cy + Math.sin(a0) * r0; circle(g, ex, ey, 10, alpha(ui.gold, form)); }
  label(g, 'CORIOLIS', E.H * 0.13, pop(t, tC), ui.gold, V(120, 130));
  label(g, 'HURRICANES', E.H * 0.79 - 160, pop(t, tH), ui.cream, V(100, 110));
} });

// s017 — "would double."  the spiral speeds up, 2X
registerShot('s017', { draw(g, t, info) {
  oceanTop(g, t); const ui = S().ui, tD = wt('double', info.shot.start, 0.66), k = prog(t, tD - 0.2, tD + 0.4);
  const spin = -t * (0.9 + 1.8 * k) - k * 2;
  hurricane(g, E.W / 2, E.H * 0.5, 420 * (1 - 0.15 * k), spin, 1);
  FX.rings(g, E.W / 2, E.H * 0.5, t, { count: 3, r0: 200, r1: 700, speed: 1.2 + k, color: ui.gold, a: 0.35 * k });
  label(g, '2X', E.H * 0.15, pop(t, tD), ui.gold, V(240, 280));
  whiteFlash(g, t > tD ? 0.5 * (1 - prog(t, tD, tD + 0.3)) : 0);
} });

// s018 — "Storm patterns would be rewritten."  YOU braced against wind and rain, lightning flashes
registerShot('s018', { draw(g, t, info) {
  const cam = { z: 1.06, x: Math.sin(t * 7) * 6 }, { GY, M } = stormSet(g, t, cam);
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2, y: GY, s: 2.2, facing: -1, outfit: YOU, pose: breathe(POSES.ready, t), rot: 0.12, expr: 'scared', rim: { color: M.rim, dir: [-1, -0.5], w: 5 } }));
  FX.rain(g, t, {});
  const fl = Math.max(0, 1 - Math.abs(t - 0.7) / 0.08) + Math.max(0, 1 - Math.abs(t - 1.5) / 0.06) * 0.7;
  if (fl > 0) { g.save(); g.fillStyle = `rgba(220,235,255,${0.5 * fl})`; g.fillRect(0, 0, E.W, E.H); g.restore(); }
} });

// s019 — "Earth wouldn't break."  the fast-spinning Earth holds together
registerShot('s019', { draw(g, t, info) {
  space(g, t, { seed: 11 }); const ui = S().ui;
  globe(g, E.W / 2, E.H * 0.5, 440 * (1 + 0.03 * t), t * 4, { blur: 0.3, eq: 0.5, sx: 1.04, sy: 0.97 });
  FX.rings(g, E.W / 2, E.H * 0.5, t, { count: 2, r0: 470, r1: 620, speed: 0.8, color: ui.blueprint, a: 0.3 });
} });

// small icons for s020
function clockIcon(g, x, y, r, c) { ring(g, x, y, r, 8, c); seg(g, [[x, y], [x, y - r * 0.6]], 8, c); seg(g, [[x, y], [x + r * 0.45, y + r * 0.1]], 8, c); }
function scaleIcon(g, x, y, r, c) { rr(g, x - r, y - r * 0.6, r * 2, r * 1.2, r * 0.3); g.strokeStyle = c; g.lineWidth = 8; g.stroke(); seg(g, [[x - r * 0.5, y], [x + r * 0.5, y]], 8, c); }
function cloudIcon(g, x, y, r, c) { for (const [dx, dy, rr2] of [[-0.45, 0.1, 0.42], [0, -0.15, 0.55], [0.45, 0.1, 0.42]]) circle(g, x + dx * r, y + dy * r, rr2 * r, c); g.fillStyle = c; g.fillRect(x - r * 0.85, y + 0.05 * r, r * 1.7, r * 0.45); }

// s020 — "But days, weight and weather would all feel like a different planet."
registerShot('s020', { draw(g, t, info) {
  space(g, t, { seed: 12 }); const ui = S().ui, g0 = info.shot.start;
  const T = [wt('days', g0, 0.31), wt('weight', g0, 1.15), wt('weather', g0, 1.71)], tD = wt('different', g0, 3.55);
  const slide = ease.inOut(prog(t, tD - 0.5, tD + 0.2));
  globe(g, E.W / 2, lerp(E.H * 0.95, E.H * 0.58, slide), 360, t * 2.5, { blur: 0.2, eq: 0.4 });
  [[clockIcon, 'DAYS'], [scaleIcon, 'WEIGHT'], [cloudIcon, 'WEATHER']].forEach(([fn, str], i) => {
    const k = pop(t, T[i]); if (k <= 0) return; const x = E.W * (0.2 + i * 0.3), y = E.H * 0.24 - slide * 60;
    g.save(); g.globalAlpha *= clamp(k) * (1 - slide); fn(g, x, y, 70 * (0.7 + 0.3 * k), ui.gold); text(g, str, x, y + 130, { size: 44, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 }); g.restore(); });
  label(g, 'DIFFERENT PLANET', E.H * 0.26, pop(t, tD), ui.gold, V(96, 100));
} });

// s021 — "Follow for more what-ifs."  end screen
registerShot('s021', { draw(g, t, info) {
  const M = mood('void');
  UI.endScreen(g, t, { question: 'Would you live here?', cast: CAST, moodColors: [M.sky[0], M.sky[1], shade(M.sky[1], 0.1)], rim: M.rim });
  globe(g, E.W / 2, E.H * 0.47, 260 * ease.out(prog(t, 0.2, 0.9)), t * 2.5, { blur: 0.2, eq: 0.4 });
} });
