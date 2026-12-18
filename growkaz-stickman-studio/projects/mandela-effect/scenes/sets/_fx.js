// sets/_fx.js — shared shot helpers (not auto-loaded).
import { E, V, ease, prog, clamp, alpha, text, wordTime, seg, measure, radGrad } from '/engine/core.js';

export const wt = (w, g0, d) => (wordTime(w, g0) ?? g0 + d) - g0;          // local time of a spoken word
export const pop = (t, st) => ease.outBack(prog(t, st - 0.05, st + 0.3));
export function label(g, str, y, a, color, size = V(120, 130)) {
  if (a <= 0) return;
  size = Math.min(size, ((E.W - 90) / (measure(g, str, 100, undefined, 900) / 100 + str.length * 0.03)));   // shrink long labels to fit the frame (incl. letter-spacing)
  const w = measure(g, str, size) * 0.5 + 80, h = size * 0.9;               // soft dark backing so labels read over bright windows
  g.save(); g.globalAlpha *= clamp(a) * 0.75; g.translate(E.W / 2, y); g.scale(1, h / w);
  g.fillStyle = radGrad(g, 0, 0, 0, w, ['rgba(10,6,4,.85)', 'rgba(10,6,4,.6)', 'rgba(10,6,4,0)']); g.beginPath(); g.arc(0, 0, w, 0, Math.PI * 2); g.fill(); g.restore();
  text(g, str, E.W / 2, y, { size: size * (0.8 + 0.2 * a), color, glow: 30, glowColor: alpha(color, 0.7), alpha: clamp(a), weight: 900, spacing: 3, stroke: 14, strokeColor: 'rgba(14,4,14,.85)' });
}
// side-view brain (front faces left): scalloped cerebrum, folds, cerebellum and brain stem
// timeline card ("DAY 1", "WEEK 1", "DAY 30") at the top of the frame
export function card(g, str, a, gold, ink = 'rgba(14,6,14,.85)') {
  if (a <= 0) return;
  const k = Math.min(1, a), w = measure(g, str, 96) + 110, h = 140, x = E.W / 2 - w / 2, y = E.H * 0.075 - h / 2;
  g.save(); g.globalAlpha *= k; g.translate(E.W / 2, y); g.scale(1, 0.2 + 0.8 * ease.outBack(k)); g.translate(-E.W / 2, -y);
  g.beginPath(); g.roundRect(x, y, w, h, 26); g.fillStyle = ink; g.fill(); g.lineWidth = 5; g.strokeStyle = gold; g.stroke();
  text(g, str, E.W / 2, y + h / 2 + 4, { size: 96, color: gold, glow: 26, glowColor: alpha(gold, 0.7), spacing: 6 });
  g.restore();
}
export function brainIcon(g, x, y, r, c, w = 7) {
  g.save(); g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round';
  const cy = y - r * 0.1, rx = r, ry = r * 0.7, N = 13, L = (dx, dy) => [x + dx * r, cy + dy * r];
  const curve = (pts) => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i += 2) g.quadraticCurveTo(...pts[i], ...pts[i + 1]); g.stroke(); };
  seg(g, [L(0.2, 0.55), L(0.26, 0.8), L(0.34, 1.0)], w * 2.2, c);                               // brain stem
  g.lineWidth = w; g.beginPath(); g.ellipse(x + 0.52 * r, cy + 0.6 * r, 0.32 * r, 0.21 * r, -0.15, 0, 7);   // cerebellum
  g.fillStyle = alpha(c, 0.18); g.fill(); g.stroke();
  for (const k of [-0.07, 0.03, 0.12]) { g.beginPath(); g.ellipse(x + 0.52 * r, cy + (0.6 + k) * r, 0.26 * r, 0.06 * r, -0.15, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = w * 0.55; g.stroke(); }
  g.lineWidth = w; g.beginPath();                                                                 // cerebrum: bumpy outline
  for (let i = 0; i <= N; i++) { const a = (Math.PI * 2 * i) / N + 0.3, px = x + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
    if (i === 0) g.moveTo(px, py); else { const am = (Math.PI * 2 * (i - 0.5)) / N + 0.3; g.quadraticCurveTo(x + Math.cos(am) * rx * 1.17, cy + Math.sin(am) * ry * 1.17, px, py); } }
  g.closePath(); g.fillStyle = alpha(c, 0.14); g.fill(); g.stroke();
  g.lineWidth = w * 0.75;                                                                         // folds (gyri / sulci)
  curve([L(0.06, -0.74), L(0.2, -0.46), L(0.02, -0.3), L(-0.16, -0.12), L(0.0, 0.06)]);          // central sulcus
  curve([L(-0.66, 0.24), L(-0.2, 0.04), L(0.36, 0.22)]);                                          // lateral fissure
  curve([L(-0.78, -0.2), L(-0.58, -0.5), L(-0.3, -0.36)]);                                        // frontal
  curve([L(-0.52, -0.04), L(-0.34, -0.22), L(-0.16, -0.04)]);
  curve([L(0.34, -0.52), L(0.58, -0.34), L(0.44, -0.12)]);                                        // parietal
  curve([L(0.58, -0.02), L(0.82, 0.04), L(0.76, 0.26)]);                                          // occipital
  curve([L(-0.42, 0.44), L(-0.06, 0.56), L(0.18, 0.42)]);                                         // temporal
  g.restore();
}
