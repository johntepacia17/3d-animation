// sets/bedroom.js — the room set + a bed, and a nightstand whose drawer slides open (with the phone inside).
import { E, layer, rr, glow, shade, circle } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { room } from './room.js';

export function bedroom(g, t, cam, o = {}) {
  return room(g, t, cam, o);   // the room's sofa is where you sit; the nightstand is drawn per shot
}
// x centre, GY floor. open 0..1 slides the top drawer out (to the right). phone: draw the phone in the drawer; phoneLit glow 0..1
export function nightstand(g, x, GY, s, open, M, o = {}) {
  const { phone = false, phoneLit = 0, glowColor = '#9fd8ff' } = o;
  const w = 190 * s, h = 210 * s, top = GY - h, dy = top + 30 * s, dh = 72 * s, off = open * 80 * s;
  rr(g, x - w / 2, top, w, h, 10 * s); g.fillStyle = shade(M.wall, -0.45); g.fill();
  rr(g, x - w / 2 - 8 * s, top - 14 * s, w + 16 * s, 16 * s, 6 * s); g.fillStyle = shade(M.wall, -0.25); g.fill();
  if (open > 0.02) {
    rr(g, x - w / 2 + 12 * s + off * 0.6, dy - 4 * s, w - 24 * s + off * 0.4, dh, 6 * s); g.fillStyle = shade(M.wall, -0.7); g.fill();
    if (phone) { rr(g, x - 42 * s + off, dy + 14 * s, 84 * s, 24 * s, 6 * s); g.fillStyle = '#0c0c12'; g.fill(); if (phoneLit > 0) glow(g, x + off, dy + 26 * s, 140 * s, glowColor, 0.55 * phoneLit); }
  }
  rr(g, x - w / 2 + 12 * s + off, dy, w - 24 * s, dh * (1 - 0.55 * open), 6 * s); g.fillStyle = shade(M.wall, -0.28); g.fill();
  circle(g, x + off, dy + dh * (1 - 0.55 * open) / 2, 7 * s, shade(M.practical, -0.2));
  rr(g, x - w / 2 + 12 * s, dy + dh + 22 * s, w - 24 * s, dh, 6 * s); g.fillStyle = shade(M.wall, -0.3); g.fill(); circle(g, x, dy + dh * 1.5 + 22 * s, 7 * s, shade(M.practical, -0.2));
  return { top: top - 14 * s };
}
