// shots/03_relationship.js — the warm/cold partner, the phone, the jackpot, traumatic bonding, relief.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, wordTime, seg, circle, ring, rr, glow, alpha, shade, text, rng, shake } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { casino, slotMachine } from '../sets/casino.js';
import { room } from '../sets/room.js';
import { pulse, heart, whiteFlash } from '../sets/_util.js';
import { YOU, PARTNER } from '../cast.js';

const rim = (M, d = [0, -1]) => ({ color: M.rim, dir: d, w: 4 });

// s010 — "Now picture a partner who's warm one day"  warm two-shot, hearts float up
registerShot('s010', { draw(g, t, info) {
  const cam = { z: 1 + 0.06 * ease.inOut(t / info.dur), x: -20 }, ui = S().ui;
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - 230, y: GY, s: 2.4, facing: 1, outfit: YOU, pose: breathe(POSES.relaxed, t, 1, 1), expr: 'happy', rim: rim(M, [1, -0.4]) });
    drawFigure(g, { x: E.W / 2 + 230, y: GY, s: 2.4, facing: -1, outfit: PARTNER, pose: breathe(posesAt(t, [[0, POSES.relaxed], [0.7, POSES.wave]]), t, 1, 2), expr: 'smile', rim: rim(M, [1, -0.4]), blink: (t % 3.3) > 3.2 });
  });
  const rd = rng(3); for (let i = 0; i < 7; i++) { const st = rd() * 2.2, k = ((t + st) % 2.4) / 2.4; heart(g, E.W / 2 - 160 + rd() * 320 + Math.sin(t * 2 + i) * 20, GY - 620 - k * 420, 16 + rd() * 14, alpha(ui.accent, 0.8 * (1 - k))); }
  FX.dust(g, t, { count: 30, color: '#ffd9a0', a: 0.4 });
} });

// s011 — "and cold the next."  same room, cold light, partner turns away
registerShot('s011', { draw(g, t, info) {
  const sh = shake(t, 5 * (1 - prog(t, 0, 0.5)), 26), cam = { z: 1.08 - 0.04 * ease.inOut(t / info.dur), x: 20 + sh[0], y: sh[1] };
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' });
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - 250, y: GY, s: 2.4, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.sad], [0.5, POSES.reach]]), t, 1, 1), expr: 'sad', rim: rim(M, [1, -0.4]) });
    drawFigure(g, { x: E.W / 2 + 270, y: GY, s: 2.4, facing: 1, outfit: PARTNER, pose: breathe(POSES.crossArms, t, 1, 2), expr: 'neutral', rim: rim(M, [-1, -0.4]) });
  });
  FX.dust(g, t, { count: 26, color: '#bcd0ff', a: 0.3 });
} });

// s012 — "You never know which one you'll get."  face + lights flipping warm/cold
registerShot('s012', { draw(g, t, info) {
  const ui = S().ui, m = Math.floor(t / 0.42) % 2 ? 'interiorCool' : 'interiorWarm', M = mood(m);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: -100, y: -200 }, { mood: m })); veil(g, '#08080e', 0.4);
  const r = V(300, 350) * (1 + 0.04 * t), cy = E.H * V(0.6, 0.5);
  glow(g, E.W / 2, E.H * 0.9, 800, M.practical, 0.35);
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: 'confused', look: [Math.sin(t * 3) * 0.5, 0.1], rimColor: M.rim, rimSide: Math.floor(t / 0.42) % 2 ? -1 : 1, blink: (t % 2.6) > 2.5 });
  text(g, '?', E.W / 2, E.H * 0.17, { size: V(190, 240), color: ui.gold, glow: 34, glowColor: alpha(ui.gold, 0.8), weight: 900, alpha: ease.out(prog(t, 0.2, 0.6)) });
  FX.dust(g, t, { count: 24 });
} });

// s013 — "So you try harder,"  phone: message after message, never an answer
registerShot('s013', { draw(g, t, info) {
  const M = mood('interiorCool'), ui = S().ui;
  blurLayer(g, 14, (g) => room(g, t, { z: 1.4 }, { mood: 'interiorCool' })); veil(g, '#08080e', 0.5);
  const sh = shake(t, 4, 18), cx = E.W / 2, cy = E.H * 0.5, pw = 560, ph = 980, bottom = cy + ph / 2;
  g.save(); g.translate(sh[0], sh[1]);
  glow(g, cx, cy, 760, M.practical, 0.22);
  rr(g, cx - pw / 2 - 16, cy - ph / 2 - 16, pw + 32, ph + 32, 70); g.fillStyle = S().ink; g.fill();
  rr(g, cx - pw / 2, cy - ph / 2, pw, ph, 56); g.fillStyle = shade(M.dark, 0.1); g.fill();
  g.save(); rr(g, cx - pw / 2, cy - ph / 2, pw, ph, 56); g.clip();
  const times = [0.1, 0.4, 0.7, 1.0, 1.3], n = times.filter((x) => t >= x).length;
  times.forEach((tm, i) => {
    const k = ease.outBack(prog(t, tm, tm + 0.25)); if (k <= 0) return;
    const bw = 200 + ((i * 53) % 150), y = bottom - 150 - (n - 1 - i) * 112 - (1 - k) * 40;
    rr(g, cx + pw / 2 - 36 - bw, y - 36, bw, 72, 36); g.fillStyle = YOU.color; g.globalAlpha = clamp(k); g.fill();
    seg(g, [[cx + pw / 2 - 66 - bw + 40, y], [cx + pw / 2 - 60 - 30, y]], 8, 'rgba(255,255,255,.8)'); g.globalAlpha = 1;
  });
  const typing = Math.floor(t * 3) % 2 === 0;                                  // the other side: typing... then nothing
  rr(g, cx - pw / 2 + 36, cy - ph / 2 + 130, 170, 72, 36); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill();
  for (let i = 0; i < 3; i++) circle(g, cx - pw / 2 + 36 + 52 + i * 33, cy - ph / 2 + 166, 8, typing && (Math.floor(t * 6) % 3 === i || true) ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.25)');
  g.restore(); g.restore();
  FX.dust(g, t, { count: 20, color: '#bcd0ff', a: 0.25 });
} });

// s014 — "and the good moments hit like a jackpot."  reels land on hearts, coins rain, white flash
registerShot('s014', { draw(g, t, info) {
  const ui = S().ui, g0 = info.shot.start, tJ = (wordTime('jackpot', g0) ?? g0 + 1.36) - g0;
  blurLayer(g, 14, (g) => casino(g, t, { z: 1.2 })); veil(g, '#000', 0.4);
  const cam = { z: 1 + 0.05 * t, r: -0.012 * Math.sin(t) }, land = [tJ - 0.5, tJ - 0.3, tJ - 0.1];
  layer(g, cam, 1, (g) => {
    slotMachine(g, E.W / 2, E.H + 160, 3.1, { t, spinning: land.map((l) => t < l), reels: ['heart', 'heart', 'heart'], lever: pulse(t, 0.2, 0.3) });
    if (t > tJ) { glow(g, E.W / 2, 902, 760, ui.gold, 0.35 * (1 - prog(t, tJ, tJ + 1.2)) + 0.12);
      for (const [dx, dy, s0] of [[-300, -150, 0], [260, -180, 0.1], [0, -230, 0.2], [-120, 160, 0.15], [300, 140, 0.05]]) { const k = prog(t, tJ + s0, tJ + s0 + 0.8); FX.sparkle(g, E.W / 2 + dx, 902 + dy, 90 * (1 - Math.abs(k * 2 - 1)) + 10, '#ffffff', 0.9); } }
  });
  if (t > tJ) { const rd = rng(21); for (let i = 0; i < 30; i++) { const st = rd() * 0.5, x = rd() * E.W, sp = 700 + rd() * 600, y = -60 + (t - tJ - st) * sp; if (t - tJ - st < 0 || y > E.H + 60) continue;
    circle(g, x, y, 22, ui.gold); ring(g, x, y, 14, 4, shade(ui.gold, -0.4)); } }
  const a = ease.outBack(prog(t, tJ, tJ + 0.3));
  if (a > 0) text(g, 'JACKPOT', E.W / 2, E.H * 0.17, { size: V(140, 170) * (0.75 + 0.25 * a), color: ui.gold, glow: 40, glowColor: 'rgba(255,120,40,.9)', alpha: clamp(a), weight: 900, spacing: 4 });
  FX.lensStreak(g, E.W / 2, 902, E.W * 1.4, '#fff3dc', t > tJ ? 0.5 : 0);
  whiteFlash(g, t > tJ ? 0.85 * (1 - prog(t, tJ, tJ + 0.35)) : 0);
} });

// s015 — "Researchers call it traumatic bonding."  blueprint: two people, a chain that tightens
function chain(g, ax, ay, bx, by, sag, col, n = 9) {
  for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(ax, bx, u), y = lerp(ay, by, u) + sag * 4 * u * (1 - u);
    const u2 = Math.min(1, u + 0.01), y2 = lerp(ay, by, u2) + sag * 4 * u2 * (1 - u2), ang = Math.atan2(y2 - y, lerp(bx, ax, 0) * 0 + (bx - ax) * 0.01);
    g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 0, 30, i % 2 ? 12 : 22, 0, 0, 7); g.stroke(); g.restore(); }
}
registerShot('s015', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start;
  const tT = (wordTime('traumatic', g0) ?? g0 + 1.03) - g0, tB = (wordTime('bonding', g0) ?? g0 + 1.57) - g0;
  const y = E.H * 0.72, s = 2.5, xa = E.W * 0.17, xb = E.W * 0.83, tension = ease.inOut(prog(t, tB, tB + 0.55));
  UI.lineFigure(g, { x: xa, y, s, pose: POSES.reach, color: alpha(c, 0.95) });
  UI.lineFigure(g, { x: xb, y, s, pose: POSES.reach, color: alpha(c, 0.95), facing: -1 });
  const ax = xa + 62 * s, bx = xb - 62 * s, hy = y - 204 * s;
  const col = tension > 0.5 ? ui.gold : alpha(c, 0.85); if (tension > 0) glow(g, E.W / 2, hy + 6, 420, ui.gold, 0.35 * tension);
  chain(g, ax, hy, bx, hy, lerp(130, 8, tension), col);
  const a1 = ease.outBack(prog(t, tT - 0.05, tT + 0.3)); if (a1 > 0) text(g, 'TRAUMATIC', E.W / 2, E.H * 0.17, { size: V(100, 118) * (0.8 + 0.2 * a1), color: ui.cream, glow: 18, glowColor: alpha(ui.cream, 0.5), alpha: clamp(a1), weight: 900, spacing: 3 });
  const a2 = ease.outBack(prog(t, tB - 0.05, tB + 0.3)); if (a2 > 0) text(g, 'BONDING', E.W / 2, E.H * 0.25, { size: V(116, 134) * (0.8 + 0.2 * a2), color: ui.gold, glow: 30, glowColor: alpha(ui.gold, 0.7), alpha: clamp(a2), weight: 900, spacing: 3 });
} });

// s016 — "The relief after the pain"  giant face: tears → relief (warm exhale) → pain again
registerShot('s016', { draw(g, t, info) {
  const g0 = info.shot.start, tR = (wordTime('relief', g0) ?? g0 + 0.31) - g0, tP = (wordTime('pain', g0) ?? g0 + 1.17) - g0;
  const relief = t >= tR && t < tP, m = relief ? 'interiorWarm' : 'interiorCool', M = mood(m);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: 80, y: -180 }, { mood: m })); veil(g, '#08080e', 0.4);
  const r = V(300, 350) * (1 + 0.04 * t), cy = E.H * V(0.6, 0.5);
  glow(g, E.W / 2, cy, 760, M.practical, relief ? 0.4 : 0.15);
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: relief ? 'sleepy' : 'cry', rimColor: M.rim, rimSide: -1 });
  FX.dust(g, t, { count: 26 });
} });

// s017 — "starts to feel like love."  the embrace in golden light, hearts burst
registerShot('s017', { draw(g, t, info) {
  const cam = { z: 1.02 + 0.07 * ease.inOut(t / info.dur) }, ui = S().ui, g0 = info.shot.start, tL = (wordTime('love', g0) ?? g0 + 1.04) - g0;
  const { GY, M } = room(g, t, cam, { mood: 'golden' });
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - 80, y: GY, s: 2.6, facing: 1, outfit: YOU, pose: breathe(POSES.holdFront, t, 1, 1), expr: 'happy', rim: rim(M, [0.3, -1]) });
    drawFigure(g, { x: E.W / 2 + 80, y: GY, s: 2.6, facing: -1, outfit: PARTNER, pose: breathe(POSES.holdFront, t, 1, 2), expr: 'smile', rim: rim(M, [-0.3, -1]) });
  });
  glow(g, E.W / 2, GY - 450, 620, M.key, 0.3);
  if (t > tL - 0.1) { const rd = rng(8); for (let i = 0; i < 12; i++) { const k = clamp((t - tL + 0.1) / 1.4 - rd() * 0.3), a0 = -Math.PI / 2 + (rd() - 0.5) * 2.2, d = 120 + k * (250 + rd() * 300);
    if (k > 0 && k < 1) heart(g, E.W / 2 + Math.cos(a0) * d, GY - 600 + Math.sin(a0) * d, 16 + rd() * 20, alpha(ui.accent, 1 - k)); } }
  FX.dust(g, t, { count: 34, color: '#ffd9a0', a: 0.45 });
} });
