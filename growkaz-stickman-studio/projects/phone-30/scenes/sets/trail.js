// sets/trail.js — night path through a park: moon, hills, tree silhouettes, fog, a pale path where crumbs glow.
import { E, V, S, mood, layer, backdrop, circle, linGrad, glow, alpha, shade } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const trailGround = () => E.H * V(0.8, 0.68);
export function trail(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = trailGround(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => {
    backdrop(g, M.sky);
    if (o.sunset) { FX.sun(g, CX + 200, GY - V(260, 380), 70, '#fff3dc', M.key, 6); FX.clouds(g, { y: GY - 900, h: 260, color: '#ffe7c7', a: 0.2, seed: 4 }); }
    else { FX.stars(g, t, { count: 140, area: [-E.W, -E.H * 0.2, E.W * 3, GY * 0.75] }); FX.moon(g, CX + 240, GY - V(680, 1060), 48); }
  });
  layer(g, cam, 0.35, (g) => FX.hills(g, { y: GY - V(150, 250), amp: 130, color: shade(M.wall, -0.15), seed: 3 }));
  layer(g, cam, 0.6, (g) => {
    for (let i = -6; i <= 14; i++) FX.tree(g, CX + i * 230 + (i % 3) * 40, GY - 30, 1.3 + (Math.abs(i) % 2) * 0.45, shade(M.dark, 0.05));
    FX.fog(g, GY - 280, 280, M.fog, 0.28);
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 20, 0, GY + 700, [shade(M.floor, 0.05), M.dark]); g.fillRect(-E.W * 2, GY - 20, E.W * 6, E.H * 2);
    g.fillStyle = alpha(shade(M.road, 0.25), 0.8); g.fillRect(-E.W * 2, GY - 6, E.W * 6, 60);
    FX.floorLines(g, GY + 60, GY + 700, 'rgba(0,0,0,.25)', 0.08);
    FX.pool(g, CX + 240, GY + 20, 520, 60, M.key, 0.12);
  });
  return { GY, CX, M };
}
// one glowing breadcrumb
export function crumb(g, x, y, r = 8, a = 1) {
  if (a <= 0) return; const ui = S().ui;
  glow(g, x, y, r * 6, ui.gold, 0.5 * a); circle(g, x, y, r, alpha(ui.cream, a)); circle(g, x - r * 0.3, y - r * 0.3, r * 0.35, alpha('#ffffff', 0.8 * a));
}
