// shots/04_twist.js — the twist at night: lost without maps, payments, the group chat; feeling cut off; end screen.
import { E, V, S, registerShot, mood, layer, ease, prog, clamp, lerp, rr, seg, circle, poly, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { trail } from '../sets/trail.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, FRIEND, CAST } from '../cast.js';

function lamp(g, x, GY, M) { seg(g, [[x, GY], [x, GY - 760]], 12, shade(M.dark, 0.1)); seg(g, [[x, GY - 760], [x + 70, GY - 760]], 10, shade(M.dark, 0.1)); circle(g, x + 70, GY - 745, 18, '#ffe9a8'); glow(g, x + 70, GY - 745, 160, '#ffd27a', 0.6); FX.lightCone(g, x + 70, GY - 745, { angle: Math.PI / 2, spread: 0.7, len: 820, color: '#ffd27a', a: 0.18 }); FX.pool(g, x + 70, GY + 10, 260, 50, '#ffd27a', 0.3); }

// s014 — "But here's the twist."
registerShot('s014', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.05 + 0.05 * t, x: 30 * t }, walk = t < 0.7;
  const { GY, M } = trail(g, t, cam, { mood: 'night' });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 - 80 + Math.min(t, 0.7) * 200, y: GY, s: 2.0, facing: 1, outfit: YOU, pose: walk ? walkPose(t * 6) : breathe(POSES.stand, t), expr: walk ? 'neutral' : 'surprised', rim: { color: M.rim, dir: [1, -0.5], w: 5 } }));
  label(g, 'THE TWIST', E.H * 0.16, pop(t, wt('twist', g0, 0.65)), ui.gold, V(160, 170));
} });

// s015 — "It's not all upside."  a signpost whose arrows keep spinning
registerShot('s015', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.1 + 0.04 * t, x: 0 };
  const { GY, M } = trail(g, t, cam, { mood: 'night' }), px = E.W / 2 + 170;
  layer(g, cam, 1, (g) => {
    seg(g, [[px, GY], [px, GY - 640]], 14, '#3a2a24');
    [0, 1, 2].forEach((i) => { const a = Math.sin(t * (2 + i) + i * 2) * 1.2 + i * 2.1, y = GY - 600 + i * 90; g.save(); g.translate(px, y); g.scale(Math.cos(a), 1);
      poly(g, [[-10, -26], [150, -26], [190, 0], [150, 26], [-10, 26]], ['#c9954a', '#b0804a', '#d8a860'][i]); g.restore(); });
    drawFigure(g, { x: E.W / 2 - 170, y: GY, s: 2.0, facing: 1, outfit: YOU, pose: breathe(POSES.shrug, t), expr: 'confused', look: [0.6, -0.6], rim: { color: M.rim, dir: [1, -0.5], w: 5 } });
  });
  label(g, 'NOT ALL UPSIDE', E.H * 0.14, pop(t, wt('upside', g0, 0.82)), ui.accent, V(120, 130));
} });

// icons for s016
function mapPin(g, x, y, r, c) { circle(g, x, y - r * 0.3, r * 0.7, c); poly(g, [[x - r * 0.6, y - r * 0.05], [x + r * 0.6, y - r * 0.05], [x, y + r * 0.9]], c); circle(g, x, y - r * 0.3, r * 0.28, '#1c1420'); }
function payCard(g, x, y, r, c) { rr(g, x - r, y - r * 0.62, r * 2, r * 1.24, r * 0.18); g.fillStyle = c; g.fill(); g.fillStyle = '#1c1420'; g.fillRect(x - r, y - r * 0.32, r * 2, r * 0.26); rr(g, x - r * 0.75, y + r * 0.12, r * 0.5, r * 0.3, 4); g.fillStyle = '#ffd27a'; g.fill(); }
function chatIcon(g, x, y, r, c) { rr(g, x - r, y - r * 0.7, r * 2, r * 1.3, r * 0.5); g.fillStyle = c; g.fill(); poly(g, [[x - r * 0.5, y + r * 0.5], [x - r * 0.75, y + r * 0.95], [x - r * 0.1, y + r * 0.55]], c); for (let i = -1; i <= 1; i++) circle(g, x + i * r * 0.5, y - r * 0.05, r * 0.14, '#1c1420'); }

// s016 — "Maps, payments, the group chat."
registerShot('s016', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.12, x: 0 };
  const { GY, M } = trail(g, t, cam, { mood: 'night' }), cx = E.W / 2, hy = GY - 520;
  layer(g, cam, 1, (g) => drawFigure(g, { x: cx, y: GY, s: 2.0, facing: 1, outfit: YOU, pose: breathe(POSES.handsOnHead, t), expr: 'worried', rim: { color: M.rim, dir: [0, -1], w: 5 } }));
  const items = [[mapPin, 'MAPS', wt('maps', g0, 0.12), -300, 0], [payCard, 'PAYMENTS', wt('payments', g0, 0.72), 0, -170], [chatIcon, 'GROUP CHAT', wt('group', g0, 1.48), 300, 0]];
  items.forEach(([fn, str, tm, dx, dy]) => { const k = pop(t, tm); if (k <= 0) return; const x = cx + dx, y = hy + dy - 120;
    glow(g, x, y, 120, '#9fd8ff', 0.4 * clamp(k)); g.save(); g.translate(x, y); g.scale(k, k); fn(g, 0, 0, 62, '#cfe3ff'); g.restore();
    const ks = clamp((t - tm - 0.3) / 0.25); if (ks > 0) seg(g, [[x - 70, y + 70], [x - 70 + 140 * ks, y + 70 - 140 * ks]], 12, ui.accent);
    text(g, str, x, y + 115, { size: 36, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: clamp(k) }); });
} });

// s017 — "Some people feel more cut off, not less."  alone under a streetlight, the chat drifting away
registerShot('s017', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, cam = { z: 1.06 - 0.03 * ease.inOut(t / info.dur), x: -40 }, tC = wt('cut', g0, 0.99);
  const { GY, M } = trail(g, t, cam, { mood: 'night' });
  layer(g, cam, 1, (g) => {
    lamp(g, E.W / 2 - 300, GY, M);
    drawFigure(g, { x: E.W / 2 - 200, y: GY, s: 2.0, facing: 1, outfit: YOU, pose: breathe(POSES.sad, t), expr: 'sad', rim: { color: '#ffd27a', dir: [-0.4, -1], w: 5 } });
    drawFigure(g, { x: E.W / 2 + 330 + t * 40, y: GY, s: 1.4, facing: 1, outfit: FRIEND, pose: walkPose(t * 5), expr: 'happy', alpha: 0.55, rim: { color: M.rim, dir: [1, -0.5], w: 3 } });
    for (let i = 0; i < 4; i++) { const k = ((t * 0.5 + i * 0.25) % 1), bx = E.W / 2 + 20 + k * 520, by = GY - 620 - i * 70 + Math.sin(t * 2 + i) * 20; UI.bubble(g, bx, by, { w: 120, h: 64, color: alpha('#cfe3ff', 0.85 * (1 - k)) }); }
  });
  label(g, 'MORE CUT OFF', E.H * 0.14, pop(t, tC), ui.accent, V(130, 140));
} });

// s020 — "Follow for more what-ifs."  end screen
registerShot('s020', { draw(g, t, info) {
  const M = mood('dusk'), ui = S().ui;
  UI.endScreen(g, t, { question: 'Phone or you?', cast: CAST, moodColors: [shade(M.sky[0], -0.5), shade(M.sky[1], -0.5), shade(M.wall, -0.3)], rim: M.rim });
  const k = ease.out(prog(t, 0.3, 1.0)), cx = E.W / 2, cy = E.H * 0.5;
  glow(g, cx, cy, 380, ui.gold, 0.3 * k);
  g.save(); g.globalAlpha = k; rr(g, cx - 110, cy - 190, 220, 380, 34); g.fillStyle = '#0c0c12'; g.fill(); g.strokeStyle = alpha(ui.gold, 0.8); g.lineWidth = 6; g.stroke();
  FX.clock(g, cx, cy, 70, 7 * 3600 + 30 * 60 + t * 120, { face: '#fff4dc' }); g.restore();
} });
