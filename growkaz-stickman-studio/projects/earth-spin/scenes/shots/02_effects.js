// shots/02_effects.js — you feel lighter, outward fling, -1% on the scale, oceans move, bulge diagram, new polar land.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { coast, groundY } from '../sets/land.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU } from '../cast.js';

function scale(g, x, y, s, c = '#eef4f8') { rr(g, x - 110 * s, y - 26 * s, 220 * s, 30 * s, 12 * s); g.fillStyle = c; g.fill(); rr(g, x - 46 * s, y - 22 * s, 92 * s, 18 * s, 6 * s); g.fillStyle = '#20303c'; g.fill(); }
function arrow(g, x1, y1, x2, y2, w, c) { seg(g, [[x1, y1], [x2, y2]], w, c); const a = Math.atan2(y2 - y1, x2 - x1), h = w * 3; poly(g, [[x2 + Math.cos(a) * h * 0.6, y2 + Math.sin(a) * h * 0.6], [x2 + Math.cos(a + 2.4) * h, y2 + Math.sin(a + 2.4) * h], [x2 + Math.cos(a - 2.4) * h, y2 + Math.sin(a - 2.4) * h]], c); }

// s009 — "First, you'd feel lighter."  YOU on a bathroom scale on an equator beach
registerShot('s009', { draw(g, t, info) {
  const cam = { z: 1.06 + 0.04 * t, x: -60 }, tL = wt('lighter', info.shot.start, 1.51), lift = ease.out(prog(t, tL, tL + 0.4));
  const { GY, M } = coast(g, t, cam, { water: groundY() + 160 });
  layer(g, cam, 1, (g) => { const x = E.W / 2 - 60; scale(g, x, GY, 1.4);
    drawFigure(g, { x, y: GY - 30 - lift * 14 - Math.sin(t * 4) * 4 * lift, s: 2.2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tL, POSES.shrug]]), t), expr: t < tL ? 'neutral' : 'surprised', look: [0, 0.8], rim: { color: M.rim, dir: [1, -0.6], w: 5 } }); });
  FX.dust(g, t, { count: 16, color: '#ffffff', a: 0.25 });
} });

// s010 — "Spinning flings things outward,"  blueprint: arrows push out from the equator
registerShot('s010', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), cx = E.W / 2, cy = E.H * 0.47, R = 280, tO = wt('outward', info.shot.start, 1.13);
  ring(g, cx, cy, R, 6, c); g.setLineDash([16, 14]); seg(g, [[cx, cy - R - 120], [cx, cy + R + 120]], 4, alpha(c, 0.6)); seg(g, [[cx - R, cy], [cx + R, cy]], 3, alpha(ui.gold, 0.7)); g.setLineDash([]);
  g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy - R - 70, 110, 28, 0, Math.PI * 0.15, Math.PI * 1.1); g.stroke();
  arrow(g, cx - 104, cy - R - 64, cx - 110, cy - R - 60, 6, c);
  const k = ease.out(prog(t, 0.2, tO + 0.3)), L = 60 + 170 * k;
  for (const sgn of [-1, 1]) { arrow(g, cx + sgn * (R + 20), cy, cx + sgn * (R + 20 + L), cy, 12, ui.gold); arrow(g, cx + sgn * (R * 0.92 + 10), cy - 110, cx + sgn * (R * 0.92 + 10 + L * 0.7), cy - 110, 8, alpha(ui.gold, 0.6)); arrow(g, cx + sgn * (R * 0.92 + 10), cy + 110, cx + sgn * (R * 0.92 + 10 + L * 0.7), cy + 110, 8, alpha(ui.gold, 0.6)); }
  glow(g, cx + R + 60, cy, 140, ui.gold, 0.3 * k); glow(g, cx - R - 60, cy, 140, ui.gold, 0.3 * k);
  label(g, 'FLUNG OUTWARD', E.H * 0.15, pop(t, tO), ui.gold, V(96, 104));
} });

// s011 — "so at the equator you'd weigh about one percent less."  scale display 70.0 → 69.3 KG, -1%
registerShot('s011', { draw(g, t, info) {
  const ui = S().ui, g0 = info.shot.start, tO = wt('one', g0, 1.75);
  blurLayer(g, 14, (g) => coast(g, t, { z: 1.6, y: 200 }, { water: groundY() + 160 })); veil(g, '#06121c', 0.4);
  const cx = E.W / 2, cy = E.H * 0.56, s = 3.2;
  rr(g, cx - 140 * s, cy - 40 * s, 280 * s, 120 * s, 30 * s); g.fillStyle = '#eef4f8'; g.fill();
  rr(g, cx - 80 * s, cy - 20 * s, 160 * s, 50 * s, 10 * s); g.fillStyle = '#0d1b28'; g.fill();
  const k = ease.inOut(prog(t, tO, tO + 0.6)), v = lerp(70.0, 69.3, k);
  text(g, v.toFixed(1) + ' KG', cx, cy + 6 * s, { size: 46 * s * 0.55, color: k > 0.98 ? ui.gold : '#9ff0d0', font: FONTS.ui, weight: 900, glow: 14, glowColor: alpha('#9ff0d0', 0.6) });
  for (const dx of [-70, 70]) { rr(g, cx + dx * s - 30 * s, cy - 90 * s, 60 * s, 40 * s, 18 * s); g.fillStyle = S().ink; g.fill(); }
  label(g, '−1%', E.H * 0.2, pop(t, tO + 0.4), ui.gold, V(200, 220));
} });

// s012 — "Then the oceans would move."  the sea surges up the beach; YOU backs away
registerShot('s012', { draw(g, t, info) {
  const cam = { z: 1.05 + 0.04 * t, x: 40 }, tM = wt('move', info.shot.start, 1.43), GYb = groundY();
  const water = lerp(GYb + 200, GYb + 50, ease.inOut(prog(t, 0.3, info.dur))) + Math.sin(t * 2.5) * 10;
  const { GY, M } = coast(g, t, cam, { water });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 80 - ease.out(prog(t, tM, info.dur)) * 160, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: t > tM ? walkPose(-t * 2 * Math.PI) : breathe(POSES.stand, t), expr: t < tM ? 'surprised' : 'scared', rim: { color: M.rim, dir: [1, -0.6], w: 5 } }));
  FX.dust(g, t, { count: 16, color: '#ffffff', a: 0.2 });
} });

// s013 — "Water gets pushed toward the equator, so seas would rise there and pull back near the poles,"  ocean bulge diagram
registerShot('s013', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tR = wt('rise', g0, 2.97), tP = wt('pull', g0, 3.91);
  const cx = E.W / 2, cy = E.H * 0.48, R = 300, k = ease.inOut(prog(t, 0.3, 3.6));
  g.fillStyle = alpha('#3aa6d8', 0.55); g.beginPath(); g.ellipse(cx, cy, R * (1.08 + 0.1 * k), R * (1.08 - 0.06 * k), 0, 0, 7); g.fill();
  g.strokeStyle = '#7fd4ff'; g.lineWidth = 5; g.stroke();
  circle(g, cx, cy, R, '#0f2238'); ring(g, cx, cy, R, 5, c);
  g.setLineDash([14, 12]); seg(g, [[cx, cy - R - 140], [cx, cy + R + 140]], 4, alpha(c, 0.5)); g.setLineDash([]);
  for (const sy of [-1, 1]) for (const sx of [-1, 1]) {                                      // flow arrows from poles to equator along the surface
    const a0 = sy < 0 ? -Math.PI / 2 : Math.PI / 2, a1 = sx > 0 ? (sy < 0 ? -0.35 : 0.35) : (sy < 0 ? -Math.PI + 0.35 : Math.PI - 0.35), rr2 = R * 1.25;
    const p = clamp(k * 1.2); g.strokeStyle = alpha(ui.gold, 0.85); g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, rr2, Math.min(a0, lerp(a0, a1, p)), Math.max(a0, lerp(a0, a1, p))); g.stroke();
    if (p > 0.1) { const ae = lerp(a0, a1, p), ex = cx + Math.cos(ae) * rr2, ey = cy + Math.sin(ae) * rr2; circle(g, ex, ey, 12, ui.gold); }
  }
  const aR = pop(t, tR); if (aR > 0) { text(g, 'RISE', cx + R + 70, cy - 70, { size: 70, color: ui.gold, weight: 900, align: 'left', alpha: clamp(aR) }); text(g, '▲', cx + R + 140, cy + 20, { size: 60, color: ui.gold, weight: 900, alpha: clamp(aR) }); }
  const aP = pop(t, tP); if (aP > 0) { text(g, 'FALL', cx, cy - R - 190, { size: 70, color: ui.cream, weight: 900, alpha: clamp(aP) }); text(g, 'FALL', cx, cy + R + 190, { size: 70, color: ui.cream, weight: 900, alpha: clamp(aP) }); }
  text(g, 'EQUATOR', cx - R - 30, cy - 30, { size: 34, color: alpha(ui.gold, 0.8), font: FONTS.ui, weight: 900, align: 'right' });
  text(g, 'POLE', cx + 30, cy - R - 110, { size: 34, color: alpha(c, 0.8), font: FONTS.ui, weight: 900, align: 'left' });
} });

// s014 — "exposing brand-new land."  polar shore: the sea drops, rocks and land appear
registerShot('s014', { draw(g, t, info) {
  const ui = S().ui, cam = { z: 1.05 + 0.04 * t, x: 60 }, tL = wt('land', info.shot.start, 1.39), GYb = groundY();
  const water = lerp(GYb + 40, GYb + 330, ease.inOut(prog(t, 0.1, 1.8)));
  const { GY, M } = coast(g, t, cam, { water, polar: true });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 220, y: GY, s: 2.0, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tL - 0.2, POSES.point]]), t), expr: t < tL ? 'surprised' : 'awe', rim: { color: M.rim, dir: [1, -0.6], w: 5 } }));
  FX.snow(g, t, { count: 60, speed: 40 });
  label(g, 'NEW LAND', E.H * 0.18, pop(t, tL), ui.gold, V(130, 140));
} });
