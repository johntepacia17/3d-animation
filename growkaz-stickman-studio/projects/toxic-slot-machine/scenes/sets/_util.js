// sets/_util.js — small helpers shared by sets and shots (files starting with _ are not auto-loaded).
import { E, ease } from '/engine/core.js';

// 0..1..0 bump centred on time tp, half-width w
export const pulse = (t, tp, w = 0.2) => { const d = Math.abs(t - tp) / w; return d >= 1 ? 0 : ease.inOut(1 - d); };
export const pulses = (t, list, w = 0.2) => list.reduce((m, tp) => Math.max(m, pulse(t, tp, w)), 0);

export function heart(g, x, y, r, col) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r * 0.9);
  g.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.8, y - r * 1.2, x, y - r * 0.45);
  g.bezierCurveTo(x + r * 0.8, y - r * 1.2, x + r * 1.5, y - r * 0.1, x, y + r * 0.9); g.fill();
}
export function whiteFlash(g, a) { if (a <= 0) return; g.save(); g.fillStyle = `rgba(255,255,255,${Math.min(1, a)})`; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore(); }
