// sets/land.js — outdoor sets: coast (beach / polar shore with a movable sea level), sky-race hill, storm.
import { E, V, S, mood, layer, backdrop, seg, circle, poly, linGrad, glow, alpha, shade, mix, clamp } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const groundY = () => E.H * V(0.8, 0.68);
const sandY = (x, GY) => (x < E.W * 0.32 ? GY : GY + (x - E.W * 0.32) * 0.32);   // flat on the left, sloping into the sea on the right

function palm(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = 16 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40 * s, y - 220 * s, x + 10 * s, y - 420 * s); g.stroke();
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55; g.lineWidth = 12 * s; g.beginPath(); g.moveTo(x + 10 * s, y - 420 * s); g.quadraticCurveTo(x + 10 * s + Math.cos(a) * 120 * s, y - 470 * s + Math.sin(a) * 60 * s, x + 10 * s + Math.cos(a) * 210 * s, y - 380 * s + Math.abs(Math.cos(a)) * 40 * s); g.stroke(); }
}

// coast: o.water = sea-surface y (smaller = higher sea), o.polar = icy shore, o.mood
export function coast(g, t, cam, o = {}) {
  const M = mood(o.mood || 'day'), GY = groundY(), CX = E.W / 2, ui = S().ui, polar = !!o.polar;
  const water = o.water ?? GY + 120, horizon = GY - V(260, 420);
  layer(g, cam, 0.15, (g) => { backdrop(g, M.sky); FX.sun(g, CX + 260, horizon - V(260, 520), 60, '#ffffff', M.key, 4); FX.clouds(g, { y: horizon - 500, h: 200, color: '#ffffff', a: 0.18, seed: 4 }); });
  layer(g, cam, 0.45, (g) => {
    g.fillStyle = linGrad(g, 0, horizon, 0, GY + 400, [mix(M.sky[0], '#1b6f9a', 0.5), '#0f4a6e']); g.fillRect(-E.W * 2, horizon, E.W * 6, E.H * 2);
    if (polar) for (let i = -4; i <= 8; i++) poly(g, [[CX + i * 260, horizon + 2], [CX + i * 260 + 70, horizon - 90 - (i % 3) * 30], [CX + i * 260 + 160, horizon + 2]], mix('#ffffff', M.sky[1], 0.25));
    FX.lensStreak(g, CX + 260, horizon + 30, E.W * 1.6, '#ffffff', 0.25);
  });
  layer(g, cam, 1, (g) => {
    const pts = [[-E.W, E.H * 2], [-E.W, GY]]; for (let x = -E.W; x <= E.W * 2; x += 30) pts.push([x, sandY(x, GY)]); pts.push([E.W * 2, E.H * 2]);
    poly(g, pts, polar ? '#5a6470' : '#d9c08a');
    seg(g, pts.slice(1, -1), polar ? 22 : 8, polar ? '#f4fbff' : shade('#d9c08a', 0.25));
    if (!polar) palm(g, CX - V(560, 400), GY, V(1.2, 1.15), shade(M.dark, 0.1));
    else for (const [x, r] of [[CX - 380, 60], [CX - 300, 40], [CX + 90, 50]]) { poly(g, [[x - r, sandY(x, GY) + 4], [x - r * 0.4, sandY(x, GY) - r * 0.9], [x + r * 0.5, sandY(x, GY) - r * 0.7], [x + r, sandY(x, GY) + 4]], '#3c444e'); }
  });
  layer(g, cam, 1, (g) => {
    g.fillStyle = alpha(polar ? '#2f7fa8' : '#2a8fb8', 0.82); g.beginPath(); g.moveTo(-E.W * 2, E.H * 2);
    for (let x = -E.W * 2; x <= E.W * 3; x += 20) g.lineTo(x, water + Math.sin(x * 0.02 + t * 3) * 8); g.lineTo(E.W * 3, E.H * 2); g.closePath(); g.fill();
    g.strokeStyle = alpha('#ffffff', 0.6); g.lineWidth = 5; g.beginPath(); for (let x = -E.W * 2; x <= E.W * 3; x += 20) { const y = water + Math.sin(x * 0.02 + t * 3) * 8; x === -E.W * 2 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
    if (polar) for (const [x, w] of [[CX + 260, 160], [CX + 460, 110]]) { const y = water + Math.sin(x * 0.02 + t * 3) * 8; poly(g, [[x - w / 2, y + 6], [x - w / 2 + 20, y - 30], [x + w / 2 - 10, y - 26], [x + w / 2, y + 6]], '#eef8ff'); }
  });
  return { GY, CX, M, sandY: (x) => sandY(x, GY) };
}

// hill under a racing sun. sunA = sun angle (0..PI is daytime, PI at the left horizon). returns dayness.
export function skyHill(g, t, cam, sunA) {
  const D = mood('day'), N = mood('night'), GY = groundY(), CX = E.W / 2;
  const h = Math.sin(sunA), day = clamp(h * 1.8 + 0.25), dusk = clamp(1 - Math.abs(h) * 3) * (h > -0.2 ? 1 : 0);
  layer(g, cam, 0.12, (g) => {
    const sky = [0, 1, 2].map((i) => mix(mix(N.sky[i], D.sky[i], day), mood('dusk').sky[Math.min(i + 1, 3)], dusk * 0.6));
    backdrop(g, sky); FX.stars(g, t, { count: 160, area: [0, 0, E.W, GY], seed: 7 });
    if (day > 0.2) backdrop(g, [alpha(D.sky[0], 0), alpha(D.sky[1], 0)]);
    const R = E.W * 0.62, sx = CX + Math.cos(sunA) * R, sy = GY - 40 - Math.sin(sunA) * R * 1.05;
    if (h > -0.15) FX.sun(g, sx, sy, 56, '#fffbe8', mix(D.key, '#ffb070', dusk), 5);
    return null;
  });
  if (day < 0.85) { g.save(); g.globalAlpha = 1 - day; FX.stars(g, t, { count: 140, area: [0, 0, E.W, GY * 0.8], seed: 9 }); g.restore(); }
  layer(g, cam, 0.4, (g) => FX.hills(g, { y: GY - 120, amp: 140, color: mix(shade(N.wall, -0.2), shade(D.grass, -0.35), day), seed: 5 }));
  layer(g, cam, 0.9, (g) => { g.fillStyle = mix(shade(N.grass, -0.3), shade(D.grass, -0.2), day); g.fillRect(-E.W * 2, GY - 10, E.W * 6, E.H * 2); });
  return { GY, CX, day, rim: mix(N.rim, D.rim, day) };
}

export function stormSet(g, t, cam) {
  const M = mood('storm'), GY = groundY(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, M.sky); for (let i = 0; i < 4; i++) FX.clouds(g, { y: 100 + i * 180, h: 160, color: '#c8d4ff', a: 0.12, seed: i + 2, count: 8 }); });
  layer(g, cam, 0.45, (g) => FX.hills(g, { y: GY - 100, amp: 110, color: shade(M.wall, -0.2), seed: 8 }));
  layer(g, cam, 0.6, (g) => { for (let i = -3; i <= 6; i++) { g.save(); g.translate(CX + i * 300, GY - 20); g.rotate(-0.12 - 0.05 * Math.sin(t * 6 + i)); g.translate(-(CX + i * 300), -(GY - 20)); FX.tree(g, CX + i * 300, GY - 20, 1.3, shade(M.dark, 0.1)); g.restore(); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 600, [shade(M.floor, 0.1), M.dark]); g.fillRect(-E.W * 2, GY - 10, E.W * 6, E.H * 2); });
  return { GY, CX, M };
}
