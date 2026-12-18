// sets/room.js — apartment living room at night. mood 'interiorWarm' = loving, 'interiorCool' = cold/lonely, 'golden' = tender.
import { E, V, mood, layer, rr, seg, circle, linGrad, glow, alpha, shade, poly } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const roomGround = () => E.H * V(0.8, 0.68);
export function sofa(g, x, GY, s, color) {
  rr(g, x - 190 * s, GY - 270 * s, 380 * s, 140 * s, 34 * s); g.fillStyle = shade(color, -0.1); g.fill();       // back
  rr(g, x - 200 * s, GY - 160 * s, 400 * s, 100 * s, 26 * s); g.fillStyle = color; g.fill();                     // seat
  rr(g, x - 230 * s, GY - 200 * s, 56 * s, 140 * s, 22 * s); g.fillStyle = shade(color, 0.06); g.fill();         // arms
  rr(g, x + 174 * s, GY - 200 * s, 56 * s, 140 * s, 22 * s); g.fill();
  for (const dx of [-190, 190]) seg(g, [[x + dx * s, GY - 60 * s], [x + dx * s, GY]], 10 * s, shade(color, -0.6));
}
export function room(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = roomGround(), CX = E.W / 2;
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [M.dark, M.wall]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    const ww = 520, wh = V(420, 560), wx = CX - ww / 2, wy = GY - V(660, 1080);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, frame: shade(M.wall, -0.55), bar: 10 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h);
      FX.skyline(g, { x, y: y + h, w, maxH: h * 0.55, color: alpha(shade(M.wall, -0.3), 0.85), windowColor: alpha(M.practical, 0.75), seed: 4 });
    });
    glow(g, wx + ww / 2, wy + wh / 2, 460, M.key, 0.12);
  });
  layer(g, cam, 0.8, (g) => {
    sofa(g, CX - V(560, 330), GY - 10, 1.15, shade(M.wall, -0.35));
    const lx = CX + V(520, 360), top = GY - 420;                          // floor lamp
    seg(g, [[lx, GY], [lx, top]], 8, shade(M.wall, -0.6)); poly(g, [[lx - 60, top], [lx + 60, top], [lx + 36, top - 70], [lx - 36, top - 70]], alpha(M.practical, 0.9));
    glow(g, lx, top - 20, 360, M.practical, 0.42);
    FX.lightCone(g, lx, top, { angle: Math.PI / 2, spread: 1.2, len: 560, color: M.practical, a: 0.14 });
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 700, [shade(M.floor, 0.08), M.dark]); g.fillRect(-E.W, GY - 10, E.W * 3, E.H * 2);
    FX.floorLines(g, GY - 10, GY + 700, 'rgba(0,0,0,.22)', 0.07);
    FX.pool(g, CX, GY + 14, 420, 60, M.practical, 0.2);
  });
  return { GY, CX, M };
}
