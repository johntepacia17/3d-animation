// shots/01_spin.js — the equator, 1,670 km/h, spin doubles, 12-hour day, 6 light / 6 dark, the racing sun, 730-day year.
import { E, V, S, registerShot, mood, layer, ease, prog, clamp, lerp, seg, circle, ring, rr, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { globe, space } from '../sets/globe.js';
import { skyHill } from '../sets/land.js';
import { whiteFlash } from '../sets/_util.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU } from '../cast.js';

const G = () => [E.W / 2, E.H * 0.5];

// s001 — "At the equator,"  Earth in space, the equator lights up
registerShot('s001', { draw(g, t, info) {
  space(g, t); const ui = S().ui, [cx, cy] = G(), R = 400 * (1 + 0.03 * t);
  const { eqFront } = globe(g, cx, cy, R, t * 0.25, { eq: ease.out(prog(t, 0.3, 0.9)) });
  UI.callout(g, t, { at: eqFront, to: [eqFront[0] + 160, eqFront[1] + 260], str: 'EQUATOR', color: ui.gold, size: 48, start: 0.5 });
} });

// s002 — "you're already moving at about 1,670 kilometers an hour."
registerShot('s002', { draw(g, t, info) {
  space(g, t, { seed: 6 }); const ui = S().ui, [cx] = G(), cy = E.H * 0.62, R = 520;
  const { eqFront } = globe(g, cx, cy, R, t * 0.3 + 0.6, { eq: 1, blur: 0.04 });
  FX.speedLines(g, t, { cx: eqFront[0], cy: eqFront[1], count: 30, a: 0.18 });
  const v = Math.round(lerp(0, 1670, ease.out(prog(t, 0.1, 1.9))));
  UI.readout(g, { value: v.toLocaleString('en-US'), x: E.W / 2, y: E.H * 0.17, align: 'center', size: V(150, 170), a: ease.out(prog(t, 0.05, 0.3)) });
  label(g, 'KM / H', E.H * 0.255, pop(t, wt('kilometers', info.shot.start, 1.74)), ui.cream, V(70, 80));
} });

// s003 — "Now imagine Earth spinning twice as fast."  spin ramps up, motion smear, 2X
registerShot('s003', { draw(g, t, info) {
  space(g, t, { seed: 8 }); const ui = S().ui, [cx, cy] = G(), tT = wt('twice', info.shot.start, 1.5);
  const k = prog(t, tT - 0.3, info.dur), rot = 0.3 * t + 7 * k * k;
  globe(g, cx, cy, 430, rot, { blur: 0.35 * k, eq: 0.6 });
  if (k > 0) FX.rings(g, cx, cy, t, { count: 3, r0: 450, r1: 700, speed: 1.4, color: ui.blueprint, a: 0.4 * k });
  const a = pop(t, tT); if (a > 0) label(g, '2X', E.H * 0.16, a, ui.gold, V(220, 260));
  whiteFlash(g, t > tT ? 0.6 * (1 - prog(t, tT, tT + 0.3)) : 0);
} });

// clock dial helper (blueprint)
function dial(g, cx, cy, R, ticks, hand, c) {
  ring(g, cx, cy, R, 8, c);
  for (let i = 0; i < ticks; i++) { const a = (i / ticks) * Math.PI * 2 - Math.PI / 2, big = i % (ticks / 4) === 0; seg(g, [[cx + Math.cos(a) * R * (big ? 0.78 : 0.86), cy + Math.sin(a) * R * (big ? 0.78 : 0.86)], [cx + Math.cos(a) * R * 0.95, cy + Math.sin(a) * R * 0.95]], big ? 8 : 4, c); }
  seg(g, [[cx, cy], [cx + Math.cos(hand) * R * 0.75, cy + Math.sin(hand) * R * 0.75]], 10, c); circle(g, cx, cy, 14, c);
}

// s004 — "Your day would shrink to twelve hours."
registerShot('s004', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tS = wt('shrink', g0, 0.73), tTw = wt('twelve', g0, 1.23);
  const twelve = t > tTw, sc = twelve ? 1 - 0.12 * ease.out(prog(t, tTw, tTw + 0.4)) : 1, cy = E.H * 0.52;
  dial(g, E.W / 2, cy, 330 * sc, twelve ? 12 : 24, t * (twelve ? 5 : 2.5) - Math.PI / 2, twelve ? ui.gold : c);
  if (twelve) glow(g, E.W / 2, cy, 420, ui.gold, 0.25);
  const a1 = clamp(pop(t, 0.05)); text(g, '24 HOURS', E.W / 2, E.H * 0.16, { size: V(110, 120), color: alpha(ui.cream, 0.9), weight: 900, alpha: a1 * (twelve ? 0.45 : 1) });
  const k = ease.out(prog(t, tS, tS + 0.35)); if (k > 0) seg(g, [[E.W / 2 - 300, E.H * 0.16], [E.W / 2 - 300 + 600 * k, E.H * 0.16]], 12, ui.accent);
  label(g, '12 HOURS', E.H * 0.25, pop(t, tTw), ui.gold, V(130, 140));
} });

// s005 — "Six of light, six of dark."  half-gold / half-navy dial
registerShot('s005', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, g0 = info.shot.start, tL = wt('light', g0, 0.37), tD = wt('dark', g0, 1.43), cx = E.W / 2, cy = E.H * 0.48, R = 320;
  const kl = ease.out(prog(t, tL - 0.1, tL + 0.4)), kd = ease.out(prog(t, tD - 0.1, tD + 0.4));
  g.fillStyle = alpha(ui.gold, 0.85); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * kl); g.closePath(); g.fill();
  g.fillStyle = '#0d1b36'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, Math.PI / 2, Math.PI / 2 + Math.PI * kd); g.closePath(); g.fill();
  ring(g, cx, cy, R, 8, UI.bpStroke());
  if (kl > 0.5) FX.sun(g, cx + R * 0.45, cy, 46, '#fffbe8', ui.gold, 3);
  if (kd > 0.5) FX.moon(g, cx - R * 0.45, cy, 40);
  label(g, '6H LIGHT', E.H * 0.13, pop(t, tL), ui.gold, V(100, 110));
  label(g, '6H DARK', E.H * 0.79 - 170, pop(t, tD), ui.cream, V(100, 110));
} });

// s006 — "The sun would race across the sky,"  sun streaks overhead, YOU on a hill watching
registerShot('s006', { draw(g, t, info) {
  const cam = { z: 1.04 + 0.04 * t }, sunA = Math.PI * 0.92 - t * 1.35;
  const { GY, rim } = skyHill(g, t, cam, sunA);
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 120, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(POSES.pointUp, t), expr: 'shocked', look: [Math.cos(sunA) * 0.8, -0.8], rim: { color: rim, dir: [0, -1], w: 5 } }));
  FX.dust(g, t, { count: 20, color: '#ffffff', a: 0.25 });
} });

// s007 — "rising and setting in just six hours."  day/night flicker time-lapse + readout
registerShot('s007', { draw(g, t, info) {
  const ui = S().ui, cam = { z: 1.08 }, sunA = Math.PI - ((t * 2.2) % (Math.PI * 2)), tS = wt('six', info.shot.start, 1.66);
  const { GY, rim } = skyHill(g, t, cam, sunA);
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 120, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(POSES.handsOnHead, t), expr: 'awe', rim: { color: rim, dir: [0, -1], w: 5 } }));
  const a = ease.out(prog(t, tS - 0.05, tS + 0.3));
  text(g, 'SUNRISE TO SUNSET', E.W / 2, E.H * 0.1, { size: 54, color: alpha(ui.cream, 0.9), font: FONTS.ui, weight: 900, spacing: 3, alpha: a, stroke: 10, strokeColor: 'rgba(4,10,20,.8)' });
  label(g, '6 HOURS', E.H * 0.18, pop(t, tS), ui.gold, V(150, 170));
} });

// s008 — "A year would stretch to about seven hundred days."  calendar counter 365 → 730
registerShot('s008', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tS = wt('stretch', g0, 0.85), tD = wt('days', g0, 2.11);
  const cx = E.W / 2, cy = E.H * 0.45, w = 620, h = 620, k = ease.inOut(prog(t, tS, tD));
  rr(g, cx - w / 2, cy - h / 2, w, h, 40); g.fillStyle = alpha(c, 0.1); g.fill(); g.strokeStyle = c; g.lineWidth = 6; g.stroke();
  rr(g, cx - w / 2, cy - h / 2, w, 130, 40); g.fillStyle = alpha(ui.gold, 0.85); g.fill();
  for (const dx of [-170, 170]) { rr(g, cx + dx - 18, cy - h / 2 - 50, 36, 100, 18); g.fillStyle = c; g.fill(); }
  text(g, 'DAYS IN A YEAR', cx, cy - h / 2 + 66, { size: 46, color: '#0d1b36', font: FONTS.ui, weight: 900, spacing: 2 });
  const v = Math.round(lerp(365, 730, k));
  text(g, (k > 0.98 ? '~' : '') + v, cx, cy + 70, { size: 230, color: k > 0.98 ? ui.gold : ui.cream, weight: 900, glow: 26, glowColor: alpha(ui.gold, 0.6 * k) });
  if (t > tS) for (let i = 0; i < 6; i++) { const p = ((t * 3 + i / 6) % 1); rr(g, cx - w / 2 + 40, cy - h / 2 + 150 + p * 40, w - 80, 8, 4); g.fillStyle = alpha(c, 0.3 * (1 - p)); g.fill(); }
} });
