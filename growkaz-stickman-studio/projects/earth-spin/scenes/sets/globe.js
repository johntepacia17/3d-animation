// sets/globe.js — 2D orthographic "dotted continents" Earth + a space backdrop.
import { E, S, mood, backdrop, circle, ring, seg, glow, alpha, mix, radGrad, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

// rough continent outlines [lon, lat] — stylised, only used to place land dots
const POLYS = [
  [[-168, 66], [-140, 70], [-110, 73], [-85, 70], [-65, 60], [-55, 50], [-70, 44], [-80, 30], [-82, 25], [-97, 26], [-97, 18], [-88, 15], [-80, 8], [-85, 12], [-95, 15], [-105, 20], [-112, 30], [-117, 33], [-124, 40], [-125, 48], [-135, 58], [-150, 60], [-165, 60]],
  [[-50, 60], [-40, 62], [-20, 70], [-20, 80], [-40, 83], [-60, 80], [-70, 77], [-55, 68]],
  [[-80, 8], [-75, 11], [-62, 10], [-50, 0], [-35, -5], [-38, -13], [-40, -22], [-48, -28], [-58, -38], [-65, -42], [-68, -50], [-72, -54], [-75, -45], [-73, -35], [-71, -20], [-76, -14], [-81, -5], [-80, 0]],
  [[-10, 36], [-9, 43], [-2, 48], [-5, 50], [5, 53], [8, 57], [5, 62], [15, 69], [28, 71], [40, 67], [60, 69], [70, 73], [100, 77], [130, 72], [160, 70], [180, 68], [180, 62], [163, 58], [156, 51], [143, 59], [135, 54], [140, 47], [130, 42], [127, 35], [122, 40], [121, 31], [118, 24], [110, 20], [108, 12], [105, 9], [100, 13], [98, 8], [92, 22], [88, 22], [80, 15], [77, 8], [72, 20], [67, 25], [57, 25], [48, 30], [50, 26], [56, 24], [59, 22], [52, 16], [44, 13], [39, 21], [35, 28], [33, 31], [36, 36], [30, 37], [26, 40], [23, 36], [20, 40], [15, 38], [12, 44], [8, 44], [3, 43], [0, 39]],
  [[-17, 15], [-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 12], [50, 2], [40, -10], [40, -20], [35, -25], [32, -29], [27, -34], [20, -35], [18, -30], [12, -17], [13, -6], [9, 2], [8, 4], [-5, 5], [-12, 7], [-15, 11]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [145, -15], [150, -23], [153, -28], [150, -37], [141, -38], [132, -32], [124, -34], [115, -34], [113, -26]],
  [[-6, 50], [2, 51], [0, 58], [-5, 58]], [[130, 31], [141, 36], [142, 44], [140, 41]],
  [[95, 5], [105, -6], [120, -9], [140, -8], [130, 0], [118, 5], [108, 2]], [[44, -25], [50, -15], [49, -12], [44, -16]],
];
function inside(p, x, y) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; }
let DOTS = null;
function dots() {
  if (DOTS) return DOTS; DOTS = [];
  for (let lat = -84; lat <= 84; lat += 3) { const step = 3 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
    for (let lon = -180; lon < 180; lon += step) if (lat < -68 || POLYS.some((p) => inside(p, lon, lat))) DOTS.push([(lon * Math.PI) / 180, (lat * Math.PI) / 180]); }
  return DOTS;
}

// globe(g, cx, cy, R, rot, o): rot = longitude rotation (radians). o.blur = motion-smear angle, o.eq = equator line alpha, o.night = dark-side strength
export function globe(g, cx, cy, R, rot, o = {}) {
  const ui = S().ui, M = mood('void');
  const { tilt = 0.35, ocean = '#1b4f7a', land = '#9ff0d0', atmo = M.rim, blur = 0, eq = 0, night = 0.55, sx = 1, sy = 1 } = o;
  const ca = Math.cos(tilt), sa = Math.sin(tilt);
  const P = (lon, lat) => { const cl = Math.cos(lat), x = cl * Math.sin(lon + rot), y = Math.sin(lat), z = cl * Math.cos(lon + rot); return [x * sx, (y * ca - z * sa) * sy, y * sa + z * ca]; };
  glow(g, cx, cy, R * 1.45, atmo, 0.3);
  g.save(); g.translate(cx, cy); g.scale(sx, sy);
  g.fillStyle = radGrad(g, -R * 0.35, -R * 0.35, R * 0.1, R * 1.15, [mix(ocean, '#ffffff', 0.22), ocean, mix(ocean, '#000000', 0.6)]);
  g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.fill(); g.restore();
  const d = R * 0.017;
  for (const [lon, lat] of dots()) {
    const [x, y, z] = P(lon, lat); if (z <= 0.03) continue;
    const a = 0.35 + 0.65 * z;
    if (blur > 0) { const [x2, y2, z2] = P(lon - blur, lat); if (z2 > 0) seg(g, [[cx + R * x2, cy - R * y2], [cx + R * x, cy - R * y]], d * 1.5, alpha(land, a * 0.45)); }
    circle(g, cx + R * x, cy - R * y, d * (0.6 + 0.4 * z), alpha(land, a));
  }
  if (eq > 0) { g.strokeStyle = alpha(ui.gold, eq); g.lineWidth = R * 0.014; g.beginPath(); let pen = false;
    for (let i = 0; i <= 160; i++) { const [x, y, z] = P(-Math.PI + (i * 2 * Math.PI) / 160, 0); if (z <= 0) { pen = false; continue; } pen ? g.lineTo(cx + R * x, cy - R * y) : g.moveTo(cx + R * x, cy - R * y); pen = true; } g.stroke(); }
  if (night > 0) { g.save(); g.translate(cx, cy); g.scale(sx, sy); g.beginPath(); g.arc(0, 0, R + 1, 0, Math.PI * 2); g.clip();
    g.fillStyle = linGrad(g, -R, 0, R, 0, [alpha('#000610', 0), [0.55, alpha('#000610', 0)], alpha('#000610', night)]); g.fillRect(-R - 2, -R - 2, R * 2 + 4, R * 2 + 4); g.restore(); }
  g.save(); g.translate(cx, cy); g.scale(sx, sy); ring(g, 0, 0, R, R * 0.012, alpha(atmo, 0.7)); g.restore();
  return { eqFront: [cx, cy + R * sa * sy] };
}

export function space(g, t, o = {}) {
  const M = mood('void');
  backdrop(g, [M.sky[0], M.sky[1], M.sky[0]]);
  FX.stars(g, t, { count: 220, area: [0, 0, E.W, E.H], seed: o.seed || 5 });
  glow(g, E.W * 0.1, E.H * 0.08, 600, M.rim, 0.12);
}
