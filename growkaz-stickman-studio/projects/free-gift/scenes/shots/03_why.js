// shots/03_why.js — why, the debt feeling, pressure to repay, samples, stickers, gift-then-ask, the test, end screen.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, text, rng, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { giftBox, chain, envelope, hook } from '../sets/props.js';
import { heart } from '../sets/_util.js';
import { wt, pop, label, brainIcon } from '../sets/_fx.js';
import { YOU, GIVER, CAST } from '../cast.js';

const S2 = 2.2;

// s011 — "Why?"
registerShot('s011', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke();
  UI.lineFigure(g, { x: E.W / 2, y: E.H * 0.72, s: 1.9, pose: POSES.think, color: alpha(c, 0.95) });
  const k = pop(t, 0.12); if (k > 0) { glow(g, E.W / 2, E.H * 0.3, 360, ui.gold, 0.3 * k); label(g, 'WHY?', E.H * 0.3, k, ui.gold, V(220, 260)); }
} });

// s012 — "Because we hate feeling in debt."  worried face under a heavy DEBT weight
registerShot('s012', { draw(g, t, info) {
  const M = mood('interiorWarm'), ui = S().ui, tD = wt('debt', info.shot.start, 1.72);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: -80, y: -180 }, { mood: 'interiorWarm' })); veil(g, '#14100a', 0.45);
  const r = V(300, 330) * (1 + 0.03 * t), cy = E.H * 0.58 + ease.out(prog(t, tD, tD + 0.3)) * 30;
  bigFace(g, E.W / 2, cy, r, { outfit: YOU, expr: t < tD ? 'worried' : 'nervous', look: [0, -0.7], rimColor: M.rim, rimSide: 1, blink: (t % 3) > 2.9 });
  const wy = lerp(-200, cy - r - 210, ease.out(prog(t, tD - 0.35, tD))), wx = E.W / 2;
  seg(g, [[wx, -20], [wx, wy]], 6, alpha(ui.cream, 0.7));
  poly(g, [[wx - 170, wy + 160], [wx - 120, wy], [wx + 120, wy], [wx + 170, wy + 160]], shade(ui.cream, -0.55));
  text(g, 'DEBT', wx, wy + 84, { size: 80, color: ui.accent, weight: 900, spacing: 4 });
} });

// s013 — "A small favor creates pressure to repay it, even when you never asked for it."  gift → pressure gauge
registerShot('s013', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tP = wt('pressure', g0, 1.52), tN = wt('never', g0, 3.54);
  const gx = E.W / 2, gy = E.H * 0.47, R = 280;
  giftBox(g, gx, E.H * 0.27 + 40, 1.0);
  text(g, 'SMALL FAVOR', gx, E.H * 0.27 + 90, { size: 36, color: alpha(ui.cream, 0.85), font: FONTS.ui, weight: 900, spacing: 3, alpha: clamp(pop(t, 0.15)) });
  g.lineWidth = 34; g.lineCap = 'butt';
  for (let i = 0; i < 3; i++) { g.strokeStyle = [alpha(c, 0.35), alpha(ui.gold, 0.6), alpha(ui.accent, 0.8)][i]; g.beginPath(); g.arc(gx, gy + 260, R, Math.PI + (i * Math.PI) / 3, Math.PI + ((i + 1) * Math.PI) / 3); g.stroke(); }
  const k = ease.inOut(prog(t, 0.5, tP + 1.2)), ang = Math.PI + Math.PI * (0.1 + 0.8 * k) + Math.sin(t * 18) * 0.02 * k;
  seg(g, [[gx, gy + 260], [gx + Math.cos(ang) * R * 0.85, gy + 260 + Math.sin(ang) * R * 0.85]], 12, ui.cream); circle(g, gx, gy + 260, 20, ui.cream);
  label(g, 'PRESSURE TO REPAY', gy + 360, pop(t, tP), ui.gold, V(80, 88));
  label(g, 'NEVER ASKED', E.H * 0.13, pop(t, tN), ui.accent, V(110, 120));
} });

// s014 — "That's why stores hand out free samples."
registerShot('s014', { draw(g, t, info) {
  const cam = { z: 1.06 + 0.05 * t }, ui = S().ui, tS = wt('samples', info.shot.start, 1.64);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' });
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 + 230, y: GY, s: S2, facing: -1, outfit: GIVER, pose: breathe(POSES.holdFront, t, 1, 2), expr: 'smile', rim: { color: M.rim, dir: [-1, -0.4], w: 5 } });
    FX.counter(g, { x: E.W / 2 - 60, y: GY, w: 520, h: 230, color: shade(M.wall, -0.45), top: shade(M.wall, -0.1), doors: 4 });
    const ty = GY - 240; g.fillStyle = '#e8e2d6'; g.beginPath(); g.ellipse(E.W / 2 + 120, ty, 150, 26, 0, 0, 7); g.fill();
    for (let i = 0; i < 6; i++) { const sx = E.W / 2 + 30 + i * 36; circle(g, sx, ty - 14, 15, i % 2 ? ui.gold : ui.accent); seg(g, [[sx, ty - 14], [sx + 4, ty - 54]], 3, '#e8e2d6'); }
    drawFigure(g, { x: E.W / 2 - 260, y: GY, s: S2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tS - 0.2, POSES.reach]]), t, 1, 1), expr: t < tS ? 'neutral' : 'happy', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
  });
  label(g, 'FREE SAMPLES', E.H * 0.16, pop(t, tS), ui.gold, V(110, 116));
} });

// s015 — "Why charities mail you free stickers."  an envelope opens and stickers pop out
registerShot('s015', { draw(g, t, info) {
  const ui = S().ui, tS = wt('stickers', info.shot.start, 1.48);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.4 }, { mood: 'interiorWarm' })); veil(g, '#14100a', 0.45);
  const cx = E.W / 2, cy = E.H * 0.58, open = ease.out(prog(t, 0.2, 0.9));
  envelope(g, cx, cy, 700, open);
  const rd = rng(7);
  for (let i = 0; i < 8; i++) { const st = 0.7 + i * 0.08, k = ease.outBack(prog(t, st, st + 0.5)); if (k <= 0) continue;
    const ang = -Math.PI / 2 + (rd() - 0.5) * 2.2, d = 260 + rd() * 200, x = cx + Math.cos(ang) * d * k, y = cy - 120 + Math.sin(ang) * d * k, col = [ui.gold, ui.accent, ui.blueprint, ui.cream][i % 4];
    if (i % 2) heart(g, x, y, 42, col); else { g.save(); g.translate(x, y); g.rotate(t + i); const pts = []; for (let j = 0; j < 10; j++) { const rr2 = j % 2 ? 22 : 50, a = (j / 10) * Math.PI * 2; pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2]); } poly(g, pts, col); g.restore(); } }
  label(g, 'FREE STICKERS', E.H * 0.16, pop(t, tS), ui.gold, V(110, 116));
} });

// s016 — "And why a 'gift' often arrives right before the ask."  gift handed over, then the clipboard comes out
registerShot('s016', { draw(g, t, info) {
  const cam = { z: 1.05 + 0.04 * t, x: -10 }, ui = S().ui, g0 = info.shot.start, tG = wt('gift', g0, 1.04), tA = wt('ask', g0, 3.48);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), you = E.W / 2 - 210, giver = E.W / 2 + 210, handY = GY - 152 * S2 + 40;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: giver, y: GY, s: S2, facing: -1, outfit: GIVER, pose: breathe(posesAt(t, [[0, POSES.holdFront], [tG + 0.4, POSES.stand], [tA - 0.3, POSES.point]]), t, 1, 2), expr: t < tA - 0.3 ? 'smile' : 'smirk', rim: { color: M.rim, dir: [-1, -0.4], w: 5 } });
    drawFigure(g, { x: you, y: GY, s: S2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tG - 0.2, POSES.holdFront]]), t, 1, 1), expr: t < tA ? 'happy' : 'surprised', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    const k = ease.inOut(prog(t, tG - 0.4, tG + 0.1)); giftBox(g, lerp(giver - 60, you + 80, k), handY, 1.1);
    const kc = ease.outBack(prog(t, tA - 0.25, tA + 0.15)); if (kc > 0) { const cx2 = giver - 150, cy2 = handY - 130;
      g.save(); g.translate(cx2, cy2); g.scale(kc, kc); rr(g, -80, -110, 160, 220, 12); g.fillStyle = '#6a4a2a'; g.fill(); rr(g, -66, -90, 132, 186, 6); g.fillStyle = ui.cream; g.fill();
      for (let i = 0; i < 4; i++) seg(g, [[-46, -50 + i * 30], [46, -50 + i * 30]], 6, alpha(S().ink, 0.4)); seg(g, [[-46, 70], [20, 70]], 6, ui.accent); g.restore(); }
  });
  label(g, 'GIFT FIRST', E.H * 0.13, pop(t, tG), ui.gold, V(100, 110));
  label(g, 'THEN THE ASK', E.H * 0.21, pop(t, tA), ui.accent, V(100, 110));
} });

// s017 — "So when something free shows up, ask one question."
registerShot('s017', { draw(g, t, info) {
  const cam = { z: 1.15 + 0.05 * t, y: -60 }, ui = S().ui, tQ = wt('question', info.shot.start, 2.65);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), x = E.W / 2 - 60;
  layer(g, cam, 1, (g) => { drawFigure(g, { x, y: GY, s: S2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.holdFront], [tQ - 0.6, POSES.think]]), t, 1, 1), expr: 'thinking', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    giftBox(g, x + 230, GY, 1.2); });
  label(g, 'ONE QUESTION', E.H * 0.16, pop(t, tQ), ui.gold, V(110, 116));
} });

// s018 — "Is it a gift, or is it a hook?"  a gift dangles on a fishing line; the lid lifts to reveal a hook
registerShot('s018', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tG = wt('gift', g0, 0.56), tH = wt('hook', g0, 1.82);
  const sway = Math.sin(t * 2) * 0.05, cx = E.W / 2 + Math.sin(t * 2) * 30, by = E.H * 0.62 + Math.cos(t * 2) * 10;
  seg(g, [[E.W / 2, -10], [cx, by - 260]], 3, alpha(c, 0.9));
  const lid = ease.out(prog(t, tH - 0.25, tH + 0.2));
  if (lid > 0) hook(g, cx + 30, by - 260 + (1 - lid) * 120, 1.3, ui.cream);
  g.save(); g.translate(cx, by); g.rotate(sway); g.translate(-cx, -by); giftBox(g, cx, by, 2.0, { lid }); g.restore();
  label(g, 'GIFT?', E.H * 0.13, pop(t, tG), ui.gold, V(140, 150));
  label(g, 'OR HOOK?', E.H * 0.21, pop(t, tH), ui.accent, V(120, 130));
} });

// s019 — "You can take a gift without owing anything."  the chain breaks; YOU walks off happy
registerShot('s019', { draw(g, t, info) {
  const cam = { z: 1.04 }, ui = S().ui, tO = wt('owing', info.shot.start, 1.51);
  const { GY, M } = room(g, t, cam, { mood: 'golden' }), x = E.W / 2 - 220 + ease.inOut(prog(t, 0.5, info.dur)) * 300, handY = GY - 152 * S2 + 40;
  layer(g, cam, 1, (g) => {
    chain(g, x + 80, handY - 50, x + 380, GY - 300, 60, ui.gold, { a: 1 - prog(t, 0.9, 1.6), broken: ease.in(prog(t, 0.2, 1.2)) });
    drawFigure(g, { x, y: GY, s: S2, facing: 1, outfit: YOU, pose: t < 0.5 ? breathe(POSES.holdFront, t) : { ...walkPose(t * 2 * Math.PI * 0.8), eF: [22, -140], hF: [36, -152] }, expr: 'happy', rim: { color: M.rim, dir: [0.4, -1], w: 5 } });
    giftBox(g, x + 80, handY, 1.1);
  });
  label(g, 'NO DEBT', E.H * 0.16, pop(t, tO), ui.gold, V(130, 140));
  FX.dust(g, t, { count: 30, color: '#ffe2b0', a: 0.4 });
} });

// s020 — "Follow for more hidden psychology."  end screen
registerShot('s020', { draw(g, t, info) {
  const M = mood('dusk'), ui = S().ui;
  UI.endScreen(g, t, { question: 'Gift or hook?', cast: CAST, moodColors: [shade(M.sky[0], -0.5), shade(M.sky[1], -0.5), shade(M.wall, -0.3)], rim: M.rim });
  const k = ease.out(prog(t, 0.3, 1.0)); glow(g, E.W / 2, E.H * 0.47, 380, ui.gold, 0.3 * k);
  giftBox(g, E.W / 2 - 110, E.H * 0.55, 1.5 * k, { a: k }); if (k > 0.2) hook(g, E.W / 2 + 150, E.H * 0.4, 1.1 * k, ui.cream);
} });
