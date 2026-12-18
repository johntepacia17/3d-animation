// sets/casino.js — night casino floor + a reusable, detailed slot machine (also used as a close-up insert).
import { E, V, S, mood, layer, backdrop, veil, rr, seg, circle, linGrad, glow, alpha, shade, text } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { heart } from './_util.js';

export const casinoGround = () => E.H * V(0.8, 0.68);
const KINDS = ['heart', 'seven', 'bar', 'cherry'];

export function symbol(g, kind, x, y, r) {
  const ui = S().ui;
  if (kind === 'heart') heart(g, x, y, r, ui.accent);
  else if (kind === 'seven') text(g, '7', x, y + r * 0.1, { size: r * 2.4, color: ui.gold, weight: 900, glow: 12, glowColor: alpha(ui.gold, 0.6) });
  else if (kind === 'bar') { rr(g, x - r * 0.9, y - r * 0.45, r * 1.8, r * 0.9, r * 0.2); g.fillStyle = ui.cream; g.fill(); seg(g, [[x - r * 0.6, y], [x + r * 0.6, y]], r * 0.18, S().ink); }
  else { circle(g, x - r * 0.45, y + r * 0.35, r * 0.4, ui.accent); circle(g, x + r * 0.45, y + r * 0.35, r * 0.4, ui.accent); seg(g, [[x - r * 0.45, y + r * 0.1], [x, y - r * 0.6], [x + r * 0.45, y + r * 0.1]], r * 0.1, ui.gold); }
}

// o: { t, spinning:[b,b,b], reels:[kind,kind,kind], lever:0..1, lit:0..1, seed }
export function slotMachine(g, x, GY, s = 1, o = {}) {
  const { t = 0, spinning = [false, false, false], reels = ['heart', 'heart', 'heart'], lever = 0, lit = 1, seed = 0 } = o;
  const ui = S().ui, w = 300 * s, h = 560 * s, top = GY - h;
  glow(g, x, top + 200 * s, 320 * s, ui.accent, 0.22 * lit);
  rr(g, x - w / 2, top, w, h, 28 * s); g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(ui.accent, -0.5), shade(ui.accent, -0.82)]); g.fill();
  rr(g, x - w / 2 + 10 * s, top + 10 * s, w - 20 * s, h - 20 * s, 22 * s); g.strokeStyle = alpha(ui.gold, 0.12 + 0.4 * lit); g.lineWidth = 4 * s; g.stroke();
  for (let i = 0; i < 7; i++) {                                         // marquee bulbs
    const on = lit > 0.5 && ((Math.floor(t * 6) + i) % 2 === 0), bx = x - 105 * s + i * 35 * s;
    circle(g, bx, top + 52 * s, 9 * s, on ? ui.gold : shade(ui.gold, -0.78)); if (on) glow(g, bx, top + 52 * s, 36 * s, ui.gold, 0.7);
  }
  const ww = 240 * s, wh = 140 * s, wx = x - ww / 2, wy = top + 110 * s;   // reel window
  rr(g, wx - 10 * s, wy - 10 * s, ww + 20 * s, wh + 20 * s, 12 * s); g.fillStyle = S().ink; g.fill();
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  g.fillStyle = lit > 0.5 ? ui.cream : shade(ui.cream, -0.75); g.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 3; i++) {
    const cx = wx + ww * (i * 2 + 1) / 6;
    if (spinning[i]) {
      const sp = t * 7 + i * 0.37 + seed, fr = sp - Math.floor(sp), base = Math.floor(sp);
      for (let k = -1; k <= 2; k++) symbol(g, KINDS[(((base + k + i * 2) % 4) + 4) % 4], cx, wy + wh / 2 + (k - fr) * wh * 0.75, 30 * s);
      g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(cx - ww / 6, wy, ww / 3, wh);
    } else symbol(g, reels[i], cx, wy + wh / 2, 34 * s);
    if (i) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(wx + ww * i / 3 - 1.5 * s, wy, 3 * s, wh); }
  }
  g.fillStyle = linGrad(g, 0, wy, 0, wy + wh, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.45)']); g.fillRect(wx, wy, ww, wh);
  g.restore();
  seg(g, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 3 * s, alpha(ui.accent, 0.55));
  rr(g, x - 120 * s, top + 300 * s, 240 * s, 60 * s, 10 * s); g.fillStyle = shade(ui.accent, -0.75); g.fill();
  for (let i = 0; i < 3; i++) circle(g, x - 70 * s + i * 70 * s, top + 330 * s, 14 * s, i === 1 ? ui.gold : ui.accent);
  rr(g, x - 100 * s, GY - 90 * s, 200 * s, 50 * s, 10 * s); g.fillStyle = S().ink; g.fill();
  const bx = x - w / 2, by = top + 280 * s, kx = bx - 62 * s, ky = by - 200 * s + lever * 240 * s;   // lever on the left side
  seg(g, [[bx + 2 * s, by], [kx, ky]], 14 * s, shade(ui.cream, -0.5)); circle(g, kx, ky, 26 * s, ui.accent); circle(g, kx - 8 * s, ky - 8 * s, 8 * s, 'rgba(255,255,255,.55)');
}

export function casino(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = casinoGround(), CX = E.W / 2, ui = S().ui;
  layer(g, cam, 0.3, (g) => {
    backdrop(g, [M.dark, shade(M.wall, -0.25), M.wall]);
    for (let i = -3; i <= 3; i++) glow(g, CX + i * 260, GY - V(900, 1500), 300, M.practical, 0.16);
  });
  layer(g, cam, 0.6, (g) => {
    for (let i = -4; i <= 4; i++) slotMachine(g, CX + i * 330, GY - 40, 0.85, { t: t + i * 0.7, spinning: [i % 2 === 0, i % 3 === 0, true], reels: ['seven', 'bar', 'cherry'], lit: 0.7, seed: i });
  });
  veil(g, M.dark, 0.45);
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 40, 0, GY + 700, [shade(M.floor, 0.05), M.dark]); g.fillRect(-E.W, GY - 40, E.W * 3, E.H * 2);
    FX.floorLines(g, GY - 40, GY + 700, 'rgba(0,0,0,.25)', 0.08);
    for (let i = -3; i <= 3; i++) FX.pool(g, CX + i * 300, GY + 30, 220, 36, ui.accent, 0.14);
  });
  return { GY, CX, M };
}
