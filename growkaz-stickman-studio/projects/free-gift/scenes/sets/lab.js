// sets/lab.js — 1950s psychology lab + the Skinner box cutaway with a pigeon, lever, chute and food tray.
import { E, V, S, mood, layer, rr, seg, circle, ring, linGrad, glow, alpha, shade, mix, poly } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const labGround = () => E.H * V(0.8, 0.68);
export function lab(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = labGround(), CX = E.W / 2;
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [M.dark, M.wall]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    const ww = 560, wh = V(400, 520), wx = CX - ww / 2, wy = GY - V(640, 1060);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 3, frame: shade(M.wall, -0.55), bar: 10, blinds: 6 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h);
      FX.sun(g, x + w / 2, y + h * 0.62, 50, '#fff7e6', M.key, 4);
      FX.skyline(g, { x, y: y + h, w, maxH: h * 0.55, color: alpha(shade(M.wall, -0.2), 0.8), windowColor: alpha(M.practical, 0.7), seed: 6 });
    });
    for (const sx of [-1, 1]) { const x0 = CX + sx * 380 - 90, y0 = GY - V(520, 900); g.fillStyle = shade(M.wall, 0.2); g.fillRect(x0, y0, 180, 8);
      for (let k = 0; k < 4; k++) { rr(g, x0 + 14 + k * 40, y0 - 54 + (k % 2) * 8, 28, 54 - (k % 2) * 8, 6); g.fillStyle = alpha(M.practical, 0.5); g.fill(); } }
    FX.clock(g, CX + V(380, 380), GY - V(560, 1160), 34, 9 * 3600 + 41 * 60 + t, { face: '#e9e2ea' });
  });
  layer(g, cam, 0.8, (g) => {
    FX.counter(g, { x: CX - 1100, y: GY - 20, w: 2200, h: 150, color: shade(M.wall, -0.45), top: shade(M.wall, -0.2), doors: 14 });
    g.fillStyle = linGrad(g, 0, GY - 20, 0, GY + 700, [shade(M.floor, 0.1), M.dark]); g.fillRect(-E.W, GY - 20, E.W * 3, E.H * 2);
    FX.floorLines(g, GY - 20, GY + 700, 'rgba(0,0,0,.2)', 0.07);
    FX.pool(g, CX, GY + 20, 420, 60, M.key, 0.22);
  });
  return { GY, CX, M };
}

// pigeon facing left (facing:-1) or right (facing:1). peck 0..1 = head pushed forward/down.
export function pigeon(g, x, y, s = 1, o = {}) {
  const { peck = 0, facing = -1, rim = '#ffc68a', tilt = 0 } = o;
  g.save(); g.translate(x, y); g.scale(-facing * s, s);                       // local shape faces left
  const shapes = (col, dx, dy) => {
    g.save(); g.translate(dx, dy);
    seg(g, [[-6, -34], [-6, -2]], 6, col); seg(g, [[16, -34], [16, -2]], 6, col);                   // legs
    seg(g, [[-6, -2], [-20, -2]], 5, col); seg(g, [[16, -2], [2, -2]], 5, col);                       // feet
    poly(g, [[44, -86], [118, -62], [112, -48], [50, -54]], col);                                    // tail
    g.fillStyle = col; g.beginPath(); g.ellipse(0, -70, 58, 40, 0.12, 0, 7); g.fill();               // body
    const hx = -64 - 40 * peck, hy = -118 + 15 * peck + tilt * 6;
    seg(g, [[-30, -92], [hx + 8, hy + 10]], 26, col); circle(g, hx, hy, 21, col);                    // neck + head
    poly(g, [[hx - 14, hy - 4], [hx - 40, hy + 6 + peck * 4], [hx - 12, hy + 10]], col);             // beak
    g.restore();
  };
  shapes(rim, -3, -3); shapes(S().ink, 0, 0);
  const hx = -64 - 40 * peck, hy = -118 + 15 * peck + tilt * 6;
  circle(g, hx - 6, hy - 4, 5, S().feature); circle(g, hx - 7, hy - 4, 2.2, S().ink);                 // eye
  g.restore();
}

// Skinner box cutaway. x centre, y bottom. o: { t, peck, lever, pellet(0..1 falling, -1 none), tray(0/1 pellet in tray), bulb }
export function skinnerBox(g, x, y, s, o = {}) {
  const { t = 0, peck = 0, lever = 0, pellet = -1, tray = 0, bulb = 1 } = o;
  const M = mood('interiorWarm'), ui = S().ui, w = 560 * s, h = 520 * s, L = x - w / 2, T = y - h;
  rr(g, L - 18 * s, T - 18 * s, w + 36 * s, h + 36 * s, 22 * s); g.fillStyle = shade(M.wall, -0.55); g.fill();
  g.save(); rr(g, L, T, w, h, 10 * s); g.clip();
  g.fillStyle = linGrad(g, 0, T, 0, y, [shade(M.key, -0.5), shade(M.wall, 0.02)]); g.fillRect(L, T, w, h);
  glow(g, x, T + 30 * s, 400 * s, M.key, 0.4 * bulb);
  for (let k = 1; k < 12; k++) seg(g, [[L + k * w / 12, y - 12 * s], [L + k * w / 12, y]], 2 * s, alpha(S().ink, 0.5));
  g.fillStyle = alpha(S().ink, 0.55); g.fillRect(L, y - 14 * s, w, 14 * s);
  seg(g, [[L + 60 * s, T + 70 * s], [L + 60 * s, y - 130 * s]], 22 * s, shade(M.wall, -0.4));             // chute
  g.restore();
  circle(g, x, T + 26 * s, 16 * s, mix(M.key, '#ffffff', 0.5)); glow(g, x, T + 26 * s, 90 * s, M.key, 0.8 * bulb);
  const ly = y - 175 * s + lever * 14 * s;                                                              // lever
  rr(g, L, ly - 10 * s, (104 - lever * 24) * s, 20 * s, 8 * s); g.fillStyle = ui.gold; g.fill();
  rr(g, L, y - 110 * s, 120 * s, 62 * s, 8 * s); g.fillStyle = S().ink; g.fill();                       // tray
  rr(g, L + 8 * s, y - 102 * s, 104 * s, 46 * s, 6 * s); g.fillStyle = shade(M.wall, -0.5); g.fill();
  if (tray) { circle(g, L + 60 * s, y - 62 * s, 12 * s, ui.gold); glow(g, L + 60 * s, y - 62 * s, 60 * s, ui.gold, 0.6); }
  if (pellet >= 0) { const px = L + 60 * s + pellet * 4 * s, py = (y - 400 * s) + pellet * 338 * s; circle(g, px, py, 12 * s, ui.gold); glow(g, px, py, 50 * s, ui.gold, 0.6); }
  pigeon(g, x + 10 * s, y - 10 * s, 1.8 * s, { peck, rim: M.rim });
}
