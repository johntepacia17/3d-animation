// sets/phone.js — big phone insert. content(g, x, y, w, h) draws the screen (clipped).
import { S, rr, glow, shade, text, alpha, FONTS } from '/engine/core.js';

export function phone(g, cx, cy, pw, ph, M, content, o = {}) {
  const { time = '11:47 PM', lit = 1 } = o;
  glow(g, cx, cy, pw * 1.4, M.practical, 0.22 * lit);
  rr(g, cx - pw / 2 - 16, cy - ph / 2 - 16, pw + 32, ph + 32, 70); g.fillStyle = S().ink; g.fill();
  rr(g, cx - pw / 2, cy - ph / 2, pw, ph, 56); g.fillStyle = shade(M.dark, 0.08 * lit); g.fill();
  g.save(); rr(g, cx - pw / 2, cy - ph / 2, pw, ph, 56); g.clip();
  if (content) content(g, cx - pw / 2, cy - ph / 2, pw, ph);
  text(g, time, cx - pw / 2 + 60, cy - ph / 2 + 44, { size: 26, color: alpha('#ffffff', 0.75 * lit), font: FONTS.ui, weight: 900, align: 'left' });
  g.restore();
  rr(g, cx - 60, cy - ph / 2 + 22, 120, 30, 15); g.fillStyle = S().ink; g.fill();
}
// chat bubble with a short label. side: -1 left (them, grey), 1 right (you, blue)
export function chatBubble(g, x, y, str, side, color, k = 1) {
  if (k <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, k); g.translate(x, y); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  const w = Math.max(200, str.length * 34 + 90);
  rr(g, side < 0 ? 0 : -w, -55, w, 110, 55); g.fillStyle = color; g.fill();
  text(g, str, side < 0 ? w / 2 : -w / 2, 2, { size: 50, color: '#ffffff', font: FONTS.ui, weight: 900 });
  g.restore();
}
