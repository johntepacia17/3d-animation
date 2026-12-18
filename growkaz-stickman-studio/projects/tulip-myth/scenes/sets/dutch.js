// sets/dutch.js — 1630s Holland: canal street with stepped gables, tavern / archive interior, harbor with tall ships; plus tulips, bulbs, coins, books.
import { E, V, S, mood, layer, backdrop, rr, seg, circle, poly, linGrad, glow, alpha, shade, mix } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const ground = () => E.H * V(0.8, 0.68);
const h01 = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// one stepped-gable canal house; base = y of its bottom
export function gable(g, x, base, w, h, col, win, lit = true) {
  const top = base - h, st = w / 8, sh = h * 0.07;
  g.fillStyle = col; g.fillRect(x - w / 2, top, w, h);
  const pts = [[x - w / 2, top]]; for (let k = 0; k < 3; k++) { pts.push([x - w / 2 + st * k, top - sh * (k + 1)]); pts.push([x - w / 2 + st * (k + 1), top - sh * (k + 1)]); }
  pts.push([x - st * 0.6, top - sh * 4.2], [x + st * 0.6, top - sh * 4.2]);
  for (let k = 2; k >= 0; k--) { pts.push([x + w / 2 - st * (k + 1), top - sh * (k + 1)]); pts.push([x + w / 2 - st * k, top - sh * (k + 1)]); }
  pts.push([x + w / 2, top]); poly(g, pts, col);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const on = lit && h01(x * 0.13 + r * 7 + c * 3) > 0.45, wx = x - w / 2 + w * (0.22 + c * 0.38), wy = top + h * (0.08 + r * 0.22);
    rr(g, wx, wy, w * 0.22, h * 0.14, 3); g.fillStyle = on ? win : shade(col, -0.45); g.fill(); if (on) glow(g, wx + w * 0.11, wy + h * 0.07, 50, win, 0.35); }
  rr(g, x - w * 0.12, base - h * 0.2, w * 0.24, h * 0.2, 4); g.fillStyle = shade(col, -0.55); g.fill();
}
const HOUSE = (M, i) => [shade(M.wall, 0.08), shade(M.wall, -0.12), mix(M.wall, '#8a4a32', 0.5), mix(M.wall, '#3a4a5a', 0.5)][((i % 4) + 4) % 4];

// canal street: houses at the back, a quay at GY, dark water in front. o.snow, o.mood
export function canal(g, t, cam, o = {}) {
  const M = mood(o.mood || 'dusk'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, M.sky); if (o.snow) FX.stars(g, t, { count: 60, area: [0, 0, E.W, GY * 0.5] }); else FX.sun(g, CX + 260, GY - V(760, 980), 46, '#fff3dc', M.key, 4); FX.clouds(g, { y: GY - 1100, h: 300, color: '#fff3e0', a: 0.12, seed: 6 }); });
  layer(g, cam, 0.5, (g) => { for (let i = -6; i <= 7; i++) { const w = 168, h = V(420, 560) + (((i * 37) % 5) + 5) % 5 * 42; gable(g, CX + i * 176, GY - 30, w, h, HOUSE(M, i), M.practical, true); } });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = shade(M.floor, -0.05); g.fillRect(-E.W * 2, GY - 30, E.W * 6, 70);
    g.fillStyle = shade(M.floor, -0.35); g.fillRect(-E.W * 2, GY + 40, E.W * 6, 14);
    g.fillStyle = linGrad(g, 0, GY + 54, 0, E.H * 1.4, [shade(M.dark, 0.1), M.dark]); g.fillRect(-E.W * 2, GY + 54, E.W * 6, E.H * 2);
    for (let i = 0; i < 18; i++) { const y = GY + 90 + i * 34, x = ((i * 211) % 1200) - 200 + Math.sin(t * 1.2 + i) * 30; seg(g, [[x, y], [x + 140 + (i % 3) * 60, y]], 4, alpha(M.practical, 0.18 - i * 0.006)); }
  });
  if (o.snow) FX.snow(g, t, { count: 160, speed: 70 });
  return { GY, CX, M };
}
// interior: wooden tavern / workshop / archive (o.shelves = ledger shelves on the back wall)
export function tavern(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [shade(M.dark, -0.2), shade(M.wall, -0.15)]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    for (let x = -E.W; x < E.W * 2; x += 260) { g.fillStyle = shade(M.wall, -0.45); g.fillRect(x, -E.H, 34, GY + E.H); }
    g.fillStyle = shade(M.wall, -0.5); g.fillRect(-E.W, GY - V(820, 1120), E.W * 3, 40);
    if (o.shelves) for (let s = 0; s < 6; s++) { const y = GY - 160 - s * 170; g.fillStyle = shade(M.wall, -0.6); g.fillRect(-E.W, y, E.W * 3, 16);
      for (let b = 0; b < 46; b++) { const bx = -260 + b * 40, bh = 110 + (h01(b * 3 + s) * 40); rr(g, bx, y - bh, 32, bh, 3); g.fillStyle = [mix(M.wall, '#8a3a2a', 0.6), mix(M.wall, '#2a5a5a', 0.6), mix(M.wall, '#8a7a3a', 0.6), shade(M.wall, 0.1)][(b + s) % 4]; g.fill(); } }
    else { const wx = CX - 210, wy = GY - V(720, 980), ww = 420, wh = 360;
      FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 3, rows: 3, frame: shade(M.wall, -0.6), bar: 8 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, mood('dusk').sky); g.fillRect(x, y, w, h);
        for (let i = 0; i < 4; i++) gable(g, x + 50 + i * 110, y + h, 100, 140 + (i % 2) * 40, shade(mood('dusk').wall, -0.4), mood('dusk').practical, true); }); }
  });
  layer(g, cam, 0.75, (g) => { const cx = CX + 40, cy = GY - V(900, 1150); seg(g, [[cx, -E.H], [cx, cy]], 4, shade(M.wall, -0.6)); seg(g, [[cx - 120, cy], [cx + 120, cy]], 10, shade(M.wall, -0.6));
    for (const dx of [-110, -40, 40, 110]) { rr(g, cx + dx - 6, cy - 34, 12, 30, 3); g.fillStyle = '#f4ecd8'; g.fill(); circle(g, cx + dx, cy - 42 + Math.sin(t * 9 + dx) * 2, 7, '#ffd27a'); glow(g, cx + dx, cy - 42, 120, M.practical, 0.55); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 700, [shade(M.floor, 0.05), M.dark]); g.fillRect(-E.W * 2, GY - 10, E.W * 6, E.H * 2); FX.floorLines(g, GY - 10, GY + 700, 'rgba(0,0,0,.25)', 0.07); FX.pool(g, CX, GY + 14, 460, 70, M.practical, 0.25); });
  return { GY, CX, M };
}
export function ship(g, x, y, s, M) {
  poly(g, [[x - 160 * s, y - 40 * s], [x + 170 * s, y - 40 * s], [x + 120 * s, y + 30 * s], [x - 120 * s, y + 30 * s]], shade(M.wall, -0.45));
  poly(g, [[x + 120 * s, y - 40 * s], [x + 170 * s, y - 80 * s], [x + 170 * s, y - 40 * s]], shade(M.wall, -0.45));
  for (const [dx, h] of [[-70, 300], [30, 360], [120, 250]]) { seg(g, [[x + dx * s, y - 40 * s], [x + dx * s, y - h * s]], 6 * s, shade(M.wall, -0.55));
    for (let k = 0; k < 2; k++) { const sy = y - (h - 40 - k * 110) * s; poly(g, [[x + (dx - 55) * s, sy], [x + (dx + 55) * s, sy], [x + (dx + 50) * s, sy + 90 * s], [x + (dx - 50) * s, sy + 90 * s]], alpha('#f4ecd8', 0.9)); } }
}
export function harbor(g, t, cam, o = {}) {
  const M = mood(o.mood || 'golden'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, M.sky); FX.sun(g, CX + 200, GY - V(500, 700), 60, '#fff3dc', M.key, 5); FX.clouds(g, { y: GY - 1000, h: 300, color: '#fff3e0', a: 0.16, seed: 2 }); });
  layer(g, cam, 0.3, (g) => { for (let i = -3; i <= 6; i++) gable(g, CX - 900 + i * 150, GY - 220, 140, 300 + (i % 3) * 50, HOUSE(M, i), M.practical, true); });
  layer(g, cam, 0.45, (g) => { g.fillStyle = linGrad(g, 0, GY - 220, 0, GY, [mix(M.sky[1], '#2a5a6a', 0.5), '#1e3f4a']); g.fillRect(-E.W * 2, GY - 220, E.W * 6, 260);
    for (let i = 0; i < 5; i++) ship(g, CX - 380 + i * 260 + Math.sin(t * 0.8 + i) * 6, GY - 120 + Math.sin(t * 1.5 + i) * 4, 0.55 + (i % 2) * 0.15, M); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = shade(M.floor, -0.05); g.fillRect(-E.W * 2, GY - 20, E.W * 6, E.H * 2); FX.floorLines(g, GY - 20, GY + 700, 'rgba(0,0,0,.22)', 0.08); });
  return { GY, CX, M };
}

// tulip (striped = the famous rare broken-colour kind), bulb, coin, book
export function tulip(g, x, y, s, striped = false, a = 1) {
  const ui = S().ui; g.save(); g.globalAlpha *= a;
  seg(g, [[x, y], [x, y - 150 * s]], 9 * s, '#4f8a55'); g.fillStyle = '#4f8a55'; g.beginPath(); g.ellipse(x - 30 * s, y - 60 * s, 14 * s, 46 * s, -0.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 30 * s, y - 70 * s, 14 * s, 46 * s, 0.5, 0, 7); g.fill();
  const cy = y - 180 * s, base = striped ? '#f4ecd8' : ui.accent;
  poly(g, [[x - 40 * s, cy - 10 * s], [x - 30 * s, cy - 70 * s], [x - 10 * s, cy - 30 * s], [x, cy - 80 * s], [x + 10 * s, cy - 30 * s], [x + 30 * s, cy - 70 * s], [x + 40 * s, cy - 10 * s], [x + 25 * s, cy + 30 * s], [x - 25 * s, cy + 30 * s]], base);
  if (striped) for (let i = -3; i <= 3; i++) seg(g, [[x + i * 9 * s, cy + 26 * s], [x + i * 12 * s, cy - 56 * s + Math.abs(i) * 6 * s]], 5 * s, '#c0392b');
  g.restore();
}
export function bulb(g, x, y, s, glowK = 0) {
  if (glowK > 0) glow(g, x, y, 140 * s, '#ffd27a', 0.7 * glowK);
  g.fillStyle = '#c99a6a'; g.beginPath(); g.ellipse(x, y, 34 * s, 40 * s, 0, 0, 7); g.fill();
  poly(g, [[x - 14 * s, y - 30 * s], [x, y - 70 * s], [x + 14 * s, y - 30 * s]], '#c99a6a'); seg(g, [[x - 16 * s, y + 36 * s], [x - 22 * s, y + 52 * s]], 3 * s, '#8a6a4a'); seg(g, [[x + 10 * s, y + 38 * s], [x + 14 * s, y + 54 * s]], 3 * s, '#8a6a4a');
  seg(g, [[x - 18 * s, y - 10 * s], [x - 8 * s, y + 20 * s]], 4 * s, 'rgba(255,255,255,.25)');
}
export function coin(g, x, y, r) { const ui = S().ui; g.fillStyle = shade(ui.gold, -0.35); g.beginPath(); g.ellipse(x, y + r * 0.18, r, r * 0.32, 0, 0, 7); g.fill(); g.fillStyle = ui.gold; g.beginPath(); g.ellipse(x, y, r, r * 0.32, 0, 0, 7); g.fill(); }
export function book(g, x, y, w, h, col, label) {
  rr(g, x - w / 2, y - h / 2, w, h, 10); g.fillStyle = col; g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - w / 2, y - h / 2, w * 0.1, h);
  g.fillStyle = '#f4ecd8'; g.fillRect(x - w / 2 + w * 0.12, y + h / 2 - 12, w * 0.85, 10);
  if (label) { g.fillStyle = shade(col, 0.5); g.fillRect(x - w * 0.3, y - h * 0.25, w * 0.6, h * 0.08); g.fillRect(x - w * 0.2, y - h * 0.1, w * 0.4, h * 0.05); }
}
