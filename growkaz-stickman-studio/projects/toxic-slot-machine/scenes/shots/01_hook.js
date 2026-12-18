// shots/01_hook.js — hook (split screen gambler / lonely phone), the reel trap, "why do I stay", "it's psychology".
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, wordTime, seg, circle, ring, rr, glow, alpha, text, FONTS, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { casino, casinoGround, slotMachine } from '../sets/casino.js';
import { room, roomGround } from '../sets/room.js';
import { pulse, whiteFlash } from '../sets/_util.js';
import { YOU, GAMBLER } from '../cast.js';

// s001 — "A gambler and someone in a toxic relationship"  split screen: casino (top) / phone in the dark (bottom)
registerShot('s001', { draw(g, t, info) {
  const half = E.H / 2, p = t / info.dur, ui = S().ui;
  g.fillStyle = S().ink; g.fillRect(0, 0, E.W, E.H);
  // top: gambler pulling a slot machine lever
  g.save(); g.beginPath(); g.rect(0, 0, E.W, half); g.clip(); g.translate(0, 800 - casinoGround());
  const camT = { z: 1 + 0.05 * p, x: -30 * p };
  const { GY, M } = casino(g, t, camT);
  layer(g, camT, 1, (g) => {
    const mx = E.W / 2 + 200, lv = pulse(t % 1.5, 0.55, 0.38);
    slotMachine(g, mx, GY, 1.15, { t, spinning: [true, true, true], lever: lv });
    drawFigure(g, { x: mx - 340, y: GY, s: 1.25, facing: 1, outfit: GAMBLER, pose: breathe({ ...POSES.reach, hF: [64, -250 + 70 * lv], eF: [38, -190 + 14 * lv] }, t), expr: 'determined', rim: { color: M.rim, dir: [1, -0.3] } });
  });
  FX.dust(g, t, { count: 30, color: '#ffd9a0', a: 0.35 });
  g.restore();
  // bottom: someone staring at their phone (wipes in on "someone")
  const rv = ease.out(prog(t, 0.85, 1.4)), hh = half * rv;
  if (hh > 1) {
    g.save(); g.beginPath(); g.rect(0, E.H - hh, E.W, hh); g.clip(); g.translate(0, half + 800 - roomGround());
    const camB = { z: 1 + 0.05 * p, x: 30 * p };
    const R = room(g, t, camB, { mood: 'interiorCool' });
    layer(g, camB, 1, (g) => {
      const hx = E.W / 2 - 20;
      glow(g, hx + 40, R.GY - 250, 420, R.M.practical, 0.35);
      drawFigure(g, { x: hx, y: R.GY, s: 1.3, facing: 1, outfit: YOU, pose: breathe(POSES.phone, t, 1, 2), expr: t < 2 ? 'worried' : 'sad', prop: 'phone', rim: { color: R.M.rim, dir: [1, -0.3] }, blink: (t % 3.1) > 3.0 });
    });
    FX.dust(g, t, { count: 24, color: '#bcd0ff', a: 0.3 });
    g.restore();
  }
  g.fillStyle = alpha(ui.gold, 0.85 * Math.max(rv, 0.4)); g.fillRect(0, half - 2, E.W, 4); glow(g, E.W / 2, half, 500, ui.gold, 0.18 * rv);
} });

// s002 — "are stuck in the exact same trap."  reels land on hearts, a loop ring closes around them
registerShot('s002', { draw(g, t, info) {
  const ui = S().ui, M = mood('night');
  blurLayer(g, 14, (g) => casino(g, t, { z: 1.2 })); veil(g, '#000', 0.45);
  const cam = { z: 1 + 0.045 * t, r: 0.012 * Math.sin(t * 0.8) };
  const land = [0.7, 1.0, 1.3];
  layer(g, cam, 1, (g) => {
    slotMachine(g, E.W / 2, E.H + 160, 3.1, { t, spinning: land.map((l) => t < l), reels: ['heart', 'heart', 'heart'], lever: pulse(t, 0.25, 0.3) });
    const cx = E.W / 2, cy = 902, k = ease.inOut(prog(t, 1.5, 2.3));
    if (k > 0) { g.save(); g.setLineDash([26, 18]); g.lineDashOffset = -t * 40; g.strokeStyle = alpha(ui.gold, 0.9); g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 470, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke(); g.restore();
      glow(g, cx, cy, 560, ui.gold, 0.12 * k); }
    if (t > 1.3) FX.rings(g, cx, cy, t - 1.3, { count: 2, r0: 120, r1: 520, speed: 0.9, color: ui.accent, a: 0.5 * (1 - prog(t, 1.3, 2.2)) });
  });
  FX.dust(g, t, { count: 30 });
  UI.bigLine(g, t - 1.2, { str: 'SAME TRAP', dur: info.dur - 1.2, y: E.H * 0.17, size: V(96, 110) });
} });

// s003 — "Ever wonder why you stay when you know it's bad?"  giant face lit by the phone
registerShot('s003', { draw(g, t, info) {
  const M = mood('interiorCool'), ui = S().ui;
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: -120, y: -200 }, { mood: 'interiorCool' })); veil(g, '#08080e', 0.45);
  const r = V(300, 350) * (1 + 0.04 * t), cy = E.H * V(0.6, 0.5);
  glow(g, E.W / 2, E.H * 0.95, 800, M.practical, 0.4);
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: t < 2.1 ? 'worried' : 'sad', look: [Math.sin(t * 0.8) * 0.3, 0.35], rimColor: M.rim, rimSide: 1, blink: (t % 3.1) > 3.0 });
  const r2 = rng(5), g0 = info.shot.start;
  const tW = (wordTime('wonder', g0) ?? g0 + 0.3) - g0, tY = (wordTime('stay', g0) ?? g0 + 1) - g0;
  [[-0.55, -0.62, tW], [0.62, -0.5, tW + 0.4], [-0.2, -0.95, tY]].forEach(([dx, dy, st], i) => {
    const a = ease.outBack(prog(t, st, st + 0.35)); if (a <= 0) return;
    text(g, '?', E.W / 2 + dx * r + Math.sin(t * 2 + i) * 8, cy + dy * r - 10 + Math.cos(t * 1.7 + i) * 8, { size: V(120, 150) * (0.7 + 0.3 * a), color: ui.gold, glow: 24, glowColor: alpha(ui.gold, 0.7), alpha: clamp(a), weight: 900 });
  });
  FX.dust(g, t, { count: 30, color: '#bcd0ff', a: 0.3 });
} });

// s004 — "It's not weakness. It's psychology."  blueprint: WEAKNESS crossed out, PSYCHOLOGY + brain lights up
function brainIcon(g, x, y, r, c, w = 7) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; for (const dx of [-0.32, 0.32]) { g.beginPath(); g.ellipse(x + dx * r, y, r * 0.46, r * 0.62, 0, 0, 7); g.stroke(); } seg(g, [[x - r * 0.55, y - r * 0.1], [x - r * 0.2, y + r * 0.2]], w * 0.7, c); seg(g, [[x + r * 0.55, y - r * 0.1], [x + r * 0.2, y + r * 0.2]], w * 0.7, c); seg(g, [[x, y - r * 0.55], [x, y + r * 0.5]], w * 0.6, c); }
registerShot('s004', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start;
  const tW = (wordTime('weakness', g0) ?? g0 + 0.45) - g0, tP = (wordTime('psychology', g0) ?? g0 + 1.6) - g0;
  const cx = E.W / 2, headY = E.H * 0.72 - 208 * 1.8, on = prog(t, tP, tP + 0.3);
  UI.lineFigure(g, { x: cx, y: E.H * 0.72, s: 1.8, pose: POSES.stand, color: alpha(c, 0.95) });
  g.setLineDash([10, 14]); seg(g, [[cx, headY - 30], [cx, E.H * 0.4 + 130]], 3, alpha(c, 0.4 + 0.5 * on)); g.setLineDash([]);
  const col = on > 0 ? ui.gold : alpha(c, 0.7); if (on > 0) glow(g, cx, E.H * 0.4, 300, ui.gold, 0.35 * on);
  brainIcon(g, cx, E.H * 0.4, V(150, 190) * (1 + 0.05 * Math.sin(t * 6) * on), col);
  const a1 = ease.outBack(prog(t, tW - 0.05, tW + 0.3));
  if (a1 > 0) { text(g, 'WEAKNESS', cx, E.H * 0.15, { size: V(100, 110), color: alpha(ui.cream, 0.85), glow: 14, glowColor: alpha(ui.cream, 0.4), alpha: clamp(a1) });
    const k = ease.out(prog(t, tW + 0.3, tW + 0.6)); seg(g, [[cx - 330, E.H * 0.15], [cx - 330 + 660 * k, E.H * 0.15]], 12, ui.accent); }
  const a2 = ease.outBack(prog(t, tP - 0.05, tP + 0.3));
  if (a2 > 0) text(g, 'PSYCHOLOGY', cx, E.H * 0.25, { size: V(104, 118) * (0.8 + 0.2 * a2), color: ui.gold, glow: 30, glowColor: alpha(ui.gold, 0.7), alpha: clamp(a2) });
} });
