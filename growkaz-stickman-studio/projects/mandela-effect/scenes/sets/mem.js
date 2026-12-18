// sets/mem.js — Mandela Effect props: prison cell, wall calendar, top-hat gentleman, bear book, film strip, memory puzzle, car, page.
import { E, V, S, mood, layer, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, linGrad, glow, alpha, shade, text, measure, rng, FONTS } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { bigFace } from '/engine/rig2d.js';

export const cellGround = () => E.H * V(0.8, 0.68);

// a bare stone cell at night: brick wall, a barred high window with moonlight
export function cell(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = cellGround(), CX = E.W / 2;
  layer(g, cam, 0.4, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [shade(M.dark, -0.3), shade(M.wall, -0.3)]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H);
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 3;
    for (let y = GY - 10, r = 0; y > -E.H; y -= 74, r++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke();
      for (let x = -E.W + (r % 2) * 90; x < E.W * 2; x += 180) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 74); g.stroke(); } }
    const wx = CX + 200, wy = GY - V(720, 1000);
    rr(g, wx - 100, wy - 80, 200, 160, 8); g.fillStyle = '#2c3a66'; g.fill();
    FX.moon(g, wx + 30, wy - 20, 26, '#e8ecff');
    for (let i = -1; i <= 1; i++) seg(g, [[wx + i * 50, wy - 80], [wx + i * 50, wy + 80]], 12, '#141018');
    glow(g, wx, wy, 320, '#bcd0ff', 0.16);
    FX.lightCone(g, wx, wy, { angle: Math.PI * 0.64, spread: 0.32, len: 1300, color: '#bcd0ff', a: 0.13 });
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 700, [shade(M.floor, -0.1), M.dark]); g.fillRect(-E.W, GY - 10, E.W * 3, E.H * 2);
    FX.floorLines(g, GY - 10, GY + 700, 'rgba(0,0,0,.25)', 0.07);
  });
  return { GY, CX, M };
}
// foreground cell bars
export function bars(g, cam, a = 1) {
  layer(g, cam, 1.25, (g) => { g.save(); g.globalAlpha *= a;
    for (let x = -E.W * 0.2; x < E.W * 1.2; x += 210) { seg(g, [[x, -100], [x, E.H + 100]], 26, '#0c0a10'); seg(g, [[x - 6, -100], [x - 6, E.H + 100]], 4, 'rgba(255,255,255,.08)'); }
    seg(g, [[-E.W, E.H * 0.22], [E.W * 2, E.H * 0.22]], 30, '#0c0a10'); g.restore(); });
}
// tear-off wall calendar showing a big year
export function calendar(g, x, y, w, str, o = {}) {
  const h = w * 1.2, ui = S().ui, ink = o.ink || '#2a1a24';
  rr(g, x - w / 2, y - h / 2, w, h, 14); g.fillStyle = '#f4efe6'; g.fill();
  rr(g, x - w / 2, y - h / 2, w, h * 0.22, 14); g.fillStyle = o.top || ui.accent; g.fill(); g.fillRect(x - w / 2, y - h / 2 + h * 0.12, w, h * 0.1);
  for (const dx of [-0.25, 0.25]) circle(g, x + dx * w, y - h / 2 + 14, 10, '#141018');
  const size = Math.min(w * 0.36, (w * 0.86) / (measure(g, str, 100, undefined, 900) / 100));
  text(g, str, x, y + h * 0.1, { size, color: ink, weight: 900 });
}
// red rubber stamp
export function stamp(g, x, y, str, k, color, rot = -0.2) {
  if (k <= 0) return; const sc = lerp(2.4, 1, ease.out(clamp(k)));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha *= clamp(k * 1.5);
  const w = measure(g, str, 90, undefined, 900) + 80; rr(g, -w / 2, -66, w, 132, 14); g.strokeStyle = color; g.lineWidth = 12; g.stroke();
  text(g, str, 0, 4, { size: 90, color, weight: 900, spacing: 4 }); g.restore();
}
// top-hat gentleman close-up (generic): big face + hat + moustache; monocle drawn by monocle()
export function gent(g, cx, cy, r, o = {}) {
  bigFace(g, cx, cy, r, { outfit: { top: 'suit', color: '#2a2230' }, expr: o.expr || 'smile', rimColor: o.rim || '#ffc68a', rimSide: -1, talk: o.talk, look: o.look });
  const ink = '#0c0a10';
  rr(g, cx - r * 1.05, cy - r * 0.86, r * 2.1, r * 0.22, r * 0.1); g.fillStyle = ink; g.fill();                     // brim
  rr(g, cx - r * 0.66, cy - r * 1.9, r * 1.32, r * 1.1, r * 0.08); g.fill();                                          // crown
  g.fillStyle = '#b3263a'; g.fillRect(cx - r * 0.66, cy - r * 1.02, r * 1.32, r * 0.18);                             // band
  g.fillStyle = '#f2efe8';                                                                                            // white moustache
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy + r * 0.2); g.quadraticCurveTo(cx + s * r * 0.35, cy + r * 0.05, cx + s * r * 0.62, cy + r * 0.32); g.quadraticCurveTo(cx + s * r * 0.3, cy + r * 0.36, cx, cy + r * 0.3); g.fill(); }
  rr(g, cx - r * 0.18, cy + r * 1.0, r * 0.36, r * 0.28, 6); g.fillStyle = '#f2efe8'; g.fill();                       // shirt collar + bow tie
  poly(g, [[cx, cy + r * 1.12], [cx - r * 0.26, cy + r * 1.0], [cx - r * 0.26, cy + r * 1.26]], '#b3263a'); poly(g, [[cx, cy + r * 1.12], [cx + r * 0.26, cy + r * 1.0], [cx + r * 0.26, cy + r * 1.26]], '#b3263a');
}
// the (non-existent) monocle around the gent's right eye; dashed = "remembered", solid fades
export function monocle(g, cx, cy, r, a, dashed) {
  if (a <= 0) return; const x = cx + r * 0.34, y = cy - r * 0.16, rm = r * 0.3;
  g.save(); g.globalAlpha *= a; g.strokeStyle = '#ffd27a'; g.lineWidth = r * 0.05; if (dashed) g.setLineDash([r * 0.08, r * 0.07]);
  g.beginPath(); g.arc(x, y, rm, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(x + rm * 0.7, y + rm * 0.7); g.quadraticCurveTo(x + rm * 1.6, y + rm * 2.2, x + rm * 0.9, y + rm * 3.6); g.lineWidth = r * 0.02; g.stroke(); g.restore();
}
// a picture-book cover with a simple bear (own design) and a title band
export function bearBook(g, x, y, w, title, color, o = {}) {
  const h = w * 1.3, ui = S().ui;
  rr(g, x - w / 2 + 10, y - h / 2 + 14, w, h, 16); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill();
  rr(g, x - w / 2, y - h / 2, w, h, 16); g.fillStyle = color; g.fill();
  g.fillStyle = shade(color, -0.3); g.fillRect(x - w / 2, y - h / 2, w * 0.07, h);
  rr(g, x - w * 0.42, y - h * 0.44, w * 0.84, h * 0.22, 10); g.fillStyle = '#f4efe6'; g.fill();
  const size = Math.min(w * 0.13, (w * 0.76) / (measure(g, title, 100, undefined, 900) / 100));
  text(g, title, x, y - h * 0.38, { size, color: '#2a1a24', weight: 900 });
  text(g, 'BEARS', x, y - h * 0.27, { size: w * 0.1, color: shade(color, -0.4), weight: 900, spacing: 4 });
  const bx = x, by = y + h * 0.16, br = w * 0.24, fur = '#8a5a34';                                                   // bear head
  for (const s of [-1, 1]) { circle(g, bx + s * br * 0.78, by - br * 0.8, br * 0.36, fur); circle(g, bx + s * br * 0.78, by - br * 0.8, br * 0.18, '#c9955a'); }
  circle(g, bx, by, br, fur); circle(g, bx, by + br * 0.32, br * 0.44, '#d9a86a'); circle(g, bx, by + br * 0.16, br * 0.13, '#2a1a14');
  for (const s of [-1, 1]) circle(g, bx + s * br * 0.38, by - br * 0.22, br * 0.08, '#2a1a14');
  if (o.highlight) { const k = clamp(o.highlight); ring(g, x, y, Math.max(w, h) * 0.62, 6, alpha(ui.gold, 0.7 * k)); }
}
// a check mark / an X
export function check(g, x, y, s, color, k = 1) { if (k <= 0) return; g.save(); g.globalAlpha *= clamp(k); seg(g, [[x - s * 0.5, y], [x - s * 0.12, y + s * 0.4], [x + s * 0.6, y - s * 0.5]], s * 0.18, color); g.restore(); }
export function cross(g, x, y, s, color, k = 1) { if (k <= 0) return; const a = clamp(k * 2), b = clamp(k * 2 - 1); g.save(); g.lineCap = 'round';
  seg(g, [[x - s / 2, y - s / 2], [lerp(x - s / 2, x + s / 2, a), lerp(y - s / 2, y + s / 2, a)]], s * 0.16, color);
  if (b > 0) seg(g, [[x + s / 2, y - s / 2], [lerp(x + s / 2, x - s / 2, b), lerp(y - s / 2, y + s / 2, b)]], s * 0.16, color); g.restore(); }
// horizontal film strip; `fill(g, x, y, w, h, i)` draws each frame
export function filmStrip(g, x, y, w, h, scroll, fill) {
  rr(g, x, y - h / 2, w, h, 10); g.fillStyle = '#141018'; g.fill();
  const fw = h * 0.95, gap = h * 0.12, n = Math.ceil(w / (fw + gap)) + 2, off = ((scroll % (fw + gap)) + (fw + gap)) % (fw + gap);
  g.save(); g.beginPath(); g.rect(x, y - h / 2, w, h); g.clip();
  for (let i = -1; i < n; i++) { const fx = x + i * (fw + gap) + off - (fw + gap); rr(g, fx, y - h * 0.34, fw, h * 0.68, 6); g.fillStyle = '#3a3448'; g.fill(); if (fill) { g.save(); g.beginPath(); g.rect(fx, y - h * 0.34, fw, h * 0.68); g.clip(); fill(g, fx, y - h * 0.34, fw, h * 0.68, i); g.restore(); }
    for (const sy of [-0.43, 0.43]) for (let k = 0; k < 4; k++) { rr(g, fx + k * fw / 4 + fw / 16, y + sy * h - h * 0.03, fw / 8, h * 0.06, 2); g.fillStyle = '#e8e4f4'; g.fill(); } }
  g.restore();
}
// a little remembered scene (sun, hill, house) used in the puzzle and film frames
export function memoryPic(g, x, y, w, h, warm = true) {
  g.fillStyle = linGrad(g, 0, y, 0, y + h, warm ? ['#ffb38a', '#ffd9b0'] : ['#7aa0d8', '#cfe0f4']); g.fillRect(x, y, w, h);
  circle(g, x + w * 0.74, y + h * 0.28, w * 0.1, '#fff3c8');
  g.fillStyle = '#5a8a55'; g.beginPath(); g.moveTo(x, y + h); g.quadraticCurveTo(x + w * 0.4, y + h * 0.5, x + w, y + h * 0.75); g.lineTo(x + w, y + h); g.fill();
  rr(g, x + w * 0.22, y + h * 0.52, w * 0.24, h * 0.24, 4); g.fillStyle = '#f4efe6'; g.fill();
  poly(g, [[x + w * 0.19, y + h * 0.53], [x + w * 0.34, y + h * 0.38], [x + w * 0.49, y + h * 0.53]], '#b3263a');
  rr(g, x + w * 0.3, y + h * 0.63, w * 0.07, h * 0.13, 2); g.fillStyle = '#5a3a22'; g.fill();
}
// a 4x4 memory "jigsaw": pieces fly in (k 0..1); gap pieces stay empty until gapK, then fill gold
export function puzzle(g, cx, cy, size, k, gapK, ui) {
  const n = 4, p = size / n, x0 = cx - size / 2, y0 = cy - size / 2, rd = rng(11), gaps = [2, 5, 11, 13];
  rr(g, x0 - 14, y0 - 14, size + 28, size + 28, 14); g.strokeStyle = alpha(ui.cream, 0.35); g.lineWidth = 4; g.setLineDash([16, 12]); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < n * n; i++) {
    const gx = i % n, gy = Math.floor(i / n), tx = x0 + gx * p, ty = y0 + gy * p, sx = rd() * E.W - p / 2, sy = rd() * E.H - p / 2;
    const isGap = gaps.includes(i), kk = isGap ? ease.outBack(clamp(gapK * 1.6 - gaps.indexOf(i) * 0.2)) : ease.inOut(clamp(k * 1.6 - (i % 7) * 0.08));
    if (kk <= 0) continue;
    const x = lerp(sx, tx, kk), y = lerp(sy, ty, kk);
    g.save(); g.beginPath(); g.rect(x + 3, y + 3, p - 6, p - 6); g.clip();
    if (isGap) { g.fillStyle = alpha(ui.gold, 0.9); g.fillRect(x, y, p, p); text(g, '?', x + p / 2, y + p / 2 + 4, { size: p * 0.6, color: '#2a1a24', weight: 900 }); }
    else memoryPic(g, x - gx * p, y - gy * p, size, size, true);
    g.restore(); rr(g, x + 3, y + 3, p - 6, p - 6, 4); g.strokeStyle = 'rgba(20,10,20,.5)'; g.lineWidth = 3; g.stroke();
  }
}
// side-view cartoon car
export function car(g, x, y, s, color, o = {}) {
  rr(g, x - 130 * s, y - 70 * s, 260 * s, 50 * s, 20 * s); g.fillStyle = color; g.fill();
  poly(g, [[x - 70 * s, y - 68 * s], [x - 40 * s, y - 115 * s], [x + 50 * s, y - 115 * s], [x + 85 * s, y - 68 * s]], color);
  poly(g, [[x - 55 * s, y - 72 * s], [x - 32 * s, y - 106 * s], [x + 2 * s, y - 106 * s], [x + 2 * s, y - 72 * s]], o.cracked ? '#dfe8f4' : '#9fc4e8');
  poly(g, [[x + 12 * s, y - 72 * s], [x + 12 * s, y - 106 * s], [x + 46 * s, y - 106 * s], [x + 70 * s, y - 72 * s]], o.cracked ? '#dfe8f4' : '#9fc4e8');
  if (o.cracked) { g.strokeStyle = '#3a3448'; g.lineWidth = 3 * s; for (let i = 0; i < 6; i++) { const a = i * 1.05; g.beginPath(); g.moveTo(x - 20 * s, y - 90 * s); g.lineTo(x - 20 * s + Math.cos(a) * 34 * s, y - 90 * s + Math.sin(a) * 18 * s); g.stroke(); } }
  for (const dx of [-75, 75]) { circle(g, x + dx * s, y - 18 * s, 26 * s, '#141018'); circle(g, x + dx * s, y - 18 * s, 10 * s, '#8a8496'); }
}
// a sheet of paper with ruled "text" lines
export function page(g, x, y, w, h, lines = 8, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); rr(g, -w / 2, -h / 2, w, h, 12); g.fillStyle = '#f4efe6'; g.fill();
  for (let i = 0; i < lines; i++) seg(g, [[-w / 2 + 44, -h / 2 + 70 + i * (h - 120) / Math.max(1, lines - 1)], [w / 2 - 44 - (i % 3) * 40, -h / 2 + 70 + i * (h - 120) / Math.max(1, lines - 1)]], 7, 'rgba(60,40,60,.4)');
  g.restore();
}
