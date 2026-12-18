// sets/props.js — gift box, chain, soda can, fish hook, raffle tickets, envelope, balance scales.
import { S, rr, seg, circle, poly, glow, alpha, shade, lerp, text, FONTS } from '/engine/core.js';

// gift box: x centre, y bottom. lid 0..1 opens the lid.
export function giftBox(g, x, y, s = 1, o = {}) {
  const { lid = 0, color = S().ui.accent, ribbon = S().ui.gold, a = 1 } = o, w = 120 * s, h = 96 * s;
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a;
  rr(g, x - w / 2, y - h, w, h, 8 * s); g.fillStyle = color; g.fill();
  g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x + w * 0.15, y - h, w * 0.35, h);
  g.fillStyle = ribbon; g.fillRect(x - 9 * s, y - h, 18 * s, h);
  g.save(); g.translate(x - lid * 30 * s, y - h - 4 * s - lid * 90 * s); g.rotate(-lid * 0.6);
  rr(g, -w / 2 - 8 * s, -26 * s, w + 16 * s, 30 * s, 8 * s); g.fillStyle = shade(color, 0.12); g.fill();
  g.fillStyle = ribbon; g.fillRect(-9 * s, -26 * s, 18 * s, 30 * s);
  g.beginPath(); g.ellipse(-22 * s, -36 * s, 22 * s, 12 * s, -0.5, 0, 7); g.ellipse(22 * s, -36 * s, 22 * s, 12 * s, 0.5, 0, 7); g.fill(); circle(g, 0, -33 * s, 8 * s, ribbon);
  g.restore(); g.restore();
}
// chain between two points with sag; a = alpha, broken = 0..1 (links fall apart)
export function chain(g, ax, ay, bx, by, sag, col, o = {}) {
  const { n = 10, a = 1, w = 7, broken = 0, size = 24 } = o; if (a <= 0) return;
  g.save(); g.globalAlpha *= a;
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = lerp(ax, bx, u), y = lerp(ay, by, u) + sag * 4 * u * (1 - u) + broken * broken * (300 + (i % 3) * 120);
    g.save(); g.translate(x, y); g.rotate(Math.atan2(by - ay, bx - ax) + broken * (i % 2 ? 1.5 : -1.2));
    g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, size, i % 2 ? size * 0.4 : size * 0.7, 0, 0, 7); g.stroke(); g.restore();
  }
  g.restore();
}
export function sodaCan(g, x, y, s = 1) {   // x centre, y bottom
  const ui = S().ui;
  rr(g, x - 26 * s, y - 96 * s, 52 * s, 96 * s, 10 * s); g.fillStyle = ui.accent; g.fill();
  rr(g, x - 26 * s, y - 104 * s, 52 * s, 14 * s, 6 * s); g.fillStyle = '#d8d8d8'; g.fill();
  g.fillStyle = ui.cream; g.fillRect(x - 26 * s, y - 64 * s, 52 * s, 16 * s);
  g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x - 18 * s, y - 92 * s, 8 * s, 86 * s);
}
export function hook(g, x, y, s, col) {      // x,y = eye at the top
  g.strokeStyle = col; g.lineWidth = 12 * s; g.lineCap = 'round'; g.beginPath();
  g.moveTo(x, y); g.lineTo(x, y + 140 * s); g.arc(x - 45 * s, y + 140 * s, 45 * s, 0, Math.PI, false); g.lineTo(x - 90 * s, y + 110 * s); g.stroke();
  poly(g, [[x - 90 * s, y + 90 * s], [x - 108 * s, y + 126 * s], [x - 80 * s, y + 120 * s]], col);
  g.lineWidth = 6 * s; g.beginPath(); g.arc(x, y - 10 * s, 12 * s, 0, 7); g.stroke();
}
export function tickets(g, x, y, s, unroll = 0, col) {   // a roll of raffle tickets, strip unrolling downwards
  const ui = S().ui, c = col || ui.gold;
  circle(g, x, y, 46 * s, c); circle(g, x, y, 16 * s, shade(c, -0.5));
  const L = unroll * 360 * s;
  for (let i = 0; i * 70 * s < L; i++) { const yy = y + 30 * s + i * 70 * s; rr(g, x + 20 * s, yy, 80 * s, 64 * s, 6 * s); g.fillStyle = c; g.fill();
    text(g, 'No.' + (101 + i), x + 60 * s, yy + 32 * s, { size: 18 * s, color: shade(c, -0.6), font: FONTS.ui, weight: 900 }); }
}
export function envelope(g, x, y, w, open = 0) {      // x,y centre
  const ui = S().ui, h = w * 0.62;
  rr(g, x - w / 2, y - h / 2, w, h, 10); g.fillStyle = ui.cream; g.fill();
  poly(g, [[x - w / 2, y + h / 2], [x, y + 6], [x + w / 2, y + h / 2]], shade(ui.cream, -0.08));
  const fy = y - h / 2 - open * h * 0.7;
  poly(g, [[x - w / 2, y - h / 2], [x, open > 0.5 ? fy : y - h / 2 + h * 0.55 * (1 - open * 2)], [x + w / 2, y - h / 2]], shade(ui.cream, -0.15));
  rr(g, x + w / 2 - 90, y - h / 2 + 20, 60, 70, 4); g.fillStyle = ui.accent; g.fill();
}
// balance scales; tilt > 0 drops the left pan
export function scales(g, x, y, R, tilt, col, left, right) {
  seg(g, [[x, y], [x, y + R * 1.3]], 10, col); seg(g, [[x - R * 0.4, y + R * 1.3], [x + R * 0.4, y + R * 1.3]], 12, col); circle(g, x, y, 14, col);
  const lx = x - Math.cos(tilt) * R, ly = y + Math.sin(tilt) * R, rx = x + Math.cos(tilt) * R, ry = y - Math.sin(tilt) * R;
  seg(g, [[lx, ly], [rx, ry]], 10, col);
  for (const [px, py, fn] of [[lx, ly, left], [rx, ry, right]]) { seg(g, [[px, py], [px - 70, py + 160]], 3, col); seg(g, [[px, py], [px + 70, py + 160]], 3, col);
    g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.arc(px, py + 150, 90, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); fn && fn(px, py + 160); }
}
