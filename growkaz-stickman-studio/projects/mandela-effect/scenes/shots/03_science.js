// shots/03_science.js — memory isn't a recording; it rebuilds and fills gaps; Loftus's one-word change; a story rewritten; comments; end screen.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, ring, poly, glow, alpha, shade, text, rng } from '/engine/core.js';
import { drawFigure, POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { calendar, gent, monocle, bearBook, cross, filmStrip, memoryPic, puzzle, car, page } from '../sets/mem.js';
import { wt, pop, label, brainIcon } from '../sets/_fx.js';
import { YOU, RESEARCHER, WITNESS_A, WITNESS_B, CAST } from '../cast.js';

// s012 — "Because memory isn't a recording."  a brain beside a REC camera that gets crossed out
registerShot('s012', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tR = wt('recording', g0, 1.56);
  const kb = ease.outBack(prog(t, 0.05, 0.5)); if (kb > 0) { g.save(); g.translate(E.W / 2, E.H * 0.33); g.scale(kb, kb); glow(g, 0, 0, 300, ui.gold, 0.2); brainIcon(g, 0, 0, 220, c, 9); g.restore(); }
  const kc = ease.outBack(prog(t, 0.4, 0.85)), cx = E.W / 2, cy = E.H * 0.6;
  if (kc > 0) { g.save(); g.translate(cx, cy); g.scale(kc, kc);
    rr(g, -230, -120, 340, 240, 24); g.strokeStyle = c; g.lineWidth = 9; g.stroke();
    poly(g, [[110, -50], [230, -110], [230, 110], [110, 50]], alpha(c, 0.25)); g.beginPath(); g.moveTo(110, -50); g.lineTo(230, -110); g.lineTo(230, 110); g.lineTo(110, 50); g.stroke();
    circle(g, -60, 0, 70, alpha(c, 0.15)); ring(g, -60, 0, 70, 8, c);
    if (Math.sin(t * 8) > -0.2 || t > tR) circle(g, -170, -80, 18, ui.accent);
    text(g, 'REC', -110, -80, { size: 34, color: ui.accent, weight: 900, align: 'left' });
    g.restore(); }
  cross(g, cx, cy, 420, ui.accent, prog(t, tR - 0.05, tR + 0.35));
  label(g, 'NOT A RECORDING', E.H * 0.1, pop(t, tR), ui.gold, V(110, 120));
} });

// s013 — "Your brain rebuilds each memory and fills in gaps with what seems likely."  the memory jigsaw
registerShot('s013', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), g0 = info.shot.start, tR = wt('rebuilds', g0, 0.53), tG = wt('gaps', g0, 2.81), tL = wt('likely', g0, 3.97);
  brainIcon(g, E.W / 2, E.H * 0.25, 110, alpha(c, 0.8), 6);
  for (let i = 0; i < 3; i++) { const k = (t * 0.8 + i / 3) % 1; seg(g, [[E.W / 2, E.H * 0.31 + k * 90], [E.W / 2, E.H * 0.31 + k * 90 + 30]], 6, alpha(ui.gold, 0.7 * (1 - k))); }
  puzzle(g, E.W / 2, E.H * 0.48, 560, prog(t, tR - 0.2, tR + 1.3), prog(t, tG - 0.1, tL + 0.3), ui);
  label(g, 'REBUILDS', E.H * 0.1, pop(t, tR) * (1 - prog(t, tG - 0.25, tG)), ui.cream, V(140, 150));
  label(g, 'FILLS THE GAPS', E.H * 0.1, pop(t, tG), ui.gold, V(120, 130));
  label(g, 'WITH WHAT SEEMS LIKELY', E.H * 0.7, pop(t, tL), ui.cream, V(80, 88));
} });

// s014 — "Psychologist Elizabeth Loftus showed that"  a memory researcher with her notes
registerShot('s014', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tN = wt('elizabeth', g0, 0.63), cam = { z: 1.08 + 0.04 * t, x: 20 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorCool' }), x = E.W / 2 - 120;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x, y: GY, s: 2.2, facing: 1, outfit: RESEARCHER, pose: breathe(POSES.explain, t), expr: 'smile', talk: t > 0.1, rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false });
    const kb = ease.outBack(prog(t, 0.2, 0.6)); if (kb > 0) { g.save(); g.translate(x + 300, GY - 560); g.scale(kb, kb); glow(g, 0, 0, 220, ui.gold, 0.2); brainIcon(g, 0, 0, 120, ui.cream, 6); g.restore(); }
  });
  label(g, 'PSYCHOLOGIST', E.H * 0.1, pop(t, 0.1), ui.cream, V(110, 120));
  label(g, 'ELIZABETH LOFTUS', E.H * 0.18, pop(t, tN), ui.gold, V(110, 120));
} });

// s015 — "changing a single word in a question can change what people remember seeing."  HIT? vs SMASHED?
registerShot('s015', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tS = wt('single', g0, 0.73), tW = wt('word', g0, 1.13), tR = wt('remember', g0, 3.53);
  g.fillStyle = '#140a14'; g.fillRect(0, 0, E.W, E.H);
  const panels = [[E.H * 0.25, WITNESS_A, '#1f3a46', false], [E.H * 0.505, WITNESS_B, '#46202c', true]], ph = E.H * 0.245;
  panels.forEach(([py, wo, bg, smash], i) => {
    const k = ease.out(prog(t, 0.05 + i * 0.12, 0.45 + i * 0.12)); if (k <= 0) return;
    g.save(); g.globalAlpha *= k; g.beginPath(); rr(g, 30, py, E.W - 60, ph, 26); g.clip();
    g.fillStyle = bg; g.fillRect(30, py, E.W - 60, ph); glow(g, 260, py + ph * 0.4, 340, '#ffd2b0', 0.12);
    drawFigure(g, { x: 200, y: py + ph - 30, s: 1.2, facing: 1, outfit: wo, pose: breathe(t > tR && smash ? POSES.handsOnHead : POSES.think, t, 1, i), expr: t > tR && smash ? 'shocked' : 'thinking', shadow: false });
    const word = smash && t > tW ? 'SMASHED?' : 'HIT?', bx = 520, by = py + ph * 0.32, kw = smash && t > tW ? pop(t, tW) : 1;
    rr(g, bx - 190, by - 60, 380, 120, 50); g.fillStyle = '#f4efe6'; g.fill(); poly(g, [[bx - 140, by + 50], [bx - 200, by + 90], [bx - 90, by + 55]], '#f4efe6');
    text(g, word, bx, by + 4, { size: (word === 'HIT?' ? 72 : 60) * (0.85 + 0.15 * kw), color: smash && t > tW ? ui.accent : '#2a1a24', weight: 900 });
    const kc = ease.outBack(prog(t, tR - 0.1 + i * 0.1, tR + 0.3 + i * 0.1));
    if (kc > 0) { const cx = 850, cy = py + ph * 0.6; g.save(); g.translate(cx, cy); g.scale(kc, kc);
      rr(g, -150, -110, 300, 200, 60); g.fillStyle = alpha('#f4efe6', 0.95); g.fill(); car(g, 0, 60, 0.9, smash ? '#d1495b' : '#2a9d8f', { cracked: smash });
      if (smash) { const rd = rng(5); for (let j = 0; j < 7; j++) poly(g, [[-110 + rd() * 220, 70 + rd() * 10], [-100 + rd() * 220, 60], [-95 + rd() * 220, 78]], '#9fc4e8'); }
      g.restore(); }
    g.restore();
  });
  label(g, 'ONE WORD', E.H * 0.1, pop(t, tS), ui.cream, V(130, 140));
  label(g, 'A DIFFERENT MEMORY', E.H * 0.18, pop(t, tR), ui.gold, V(100, 110));
} });

// s016 — "So your memory isn't a video."  a film strip of memories snaps
registerShot('s016', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tV = wt('video', g0, 1.56), snap = ease.in(prog(t, tV - 0.05, tV + 0.8));
  blurLayer(g, 14, (g) => room(g, t, { z: 1.3 }, { mood: 'interiorCool' })); veil(g, '#0c0610', 0.5);
  const y = E.H * 0.47, h = 300, scroll = t * 260 * (1 - snap * 0.9), fill = (g, x, y, w, h, i) => memoryPic(g, x, y, w, h, i % 2 === 0);
  g.save(); g.beginPath(); g.rect(-10, 0, E.W / 2 + 10, E.H); g.clip(); g.translate(E.W / 2, y); g.rotate(-0.25 * snap); g.translate(-E.W / 2, -y + snap * 120); filmStrip(g, -40, y, E.W + 80, h, scroll, fill); g.restore();
  g.save(); g.beginPath(); g.rect(E.W / 2, 0, E.W / 2 + 10, E.H); g.clip(); g.translate(E.W / 2, y); g.rotate(0.35 * snap); g.translate(-E.W / 2, -y + snap * 420); filmStrip(g, -40, y, E.W + 80, h, scroll, fill); g.restore();
  if (t > tV - 0.05 && t < tV + 0.4) FX.sparkle(g, E.W / 2, y, 90, '#ffffff', 1 - prog(t, tV, tV + 0.4));
  label(g, 'NOT A VIDEO', E.H * 0.12, pop(t, tV), ui.gold, V(140, 150));
} });

// s017 — "It's a story your brain rewrites every time."  a page whose lines keep getting rewritten
registerShot('s017', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tS = wt('story', g0, 0.57), tW = wt('rewrites', g0, 1.37);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.3 }, { mood: 'interiorWarm' })); veil(g, '#140a10', 0.4);
  const cx = E.W / 2, cy = E.H * 0.5, pw = 640, ph = 820, k = ease.outBack(prog(t, 0.05, 0.5));
  g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy);
  page(g, cx, cy, pw, ph, 0, -0.03);
  const n = 9, x0 = cx - pw / 2 + 50, y0 = cy - ph / 2 + 90, lh = (ph - 160) / (n - 1), pass = Math.max(0, Math.floor((t - tW) / 0.45)), rd = rng(3);
  let px = x0, py = y0;
  for (let i = 0; i < n; i++) { const w = pw - 100 - (i % 3) * 50, yy = y0 + i * lh, hit = t > tW && ((i * 5 + pass * 3) % n) < 3;
    seg(g, [[x0, yy], [x0 + w, yy]], 9, hit ? alpha(ui.gold, 0.95) : 'rgba(60,40,60,.45)');
    if (hit) { const sk = prog(t, tW + pass * 0.45, tW + pass * 0.45 + 0.25); seg(g, [[x0, yy - 4], [x0 + w * sk, yy + 4]], 6, ui.accent); px = x0 + w * sk; py = yy; } }
  g.restore();
  if (t > tW) { g.save(); g.translate(px + 30, py - 40); g.rotate(0.6); rr(g, -14, -120, 28, 130, 6); g.fillStyle = '#ffd27a'; g.fill(); poly(g, [[-14, 10], [14, 10], [0, 40]], '#2a1a24'); g.restore(); }
  const kb = pop(t, tS); if (kb > 0) { g.save(); g.translate(cx + 300, cy - 420); g.scale(kb, kb); glow(g, 0, 0, 160, ui.gold, 0.3); brainIcon(g, 0, 0, 90, ui.cream, 5); g.restore(); }
  label(g, 'A STORY', E.H * 0.1, pop(t, tS), ui.cream, V(140, 150));
  label(g, 'REWRITTEN EVERY TIME', E.H * 0.18, pop(t, tW), ui.gold, V(100, 110));
} });

// s018 — "Which one did you get wrong? Tell me in the comments."  you point at the viewer, three tests orbit
registerShot('s018', { draw(g, t, info) {
  const g0 = info.shot.start, ui = S().ui, tC = wt('comments', g0, 2.13), cam = { z: 1.06 + 0.03 * t, x: 0 };
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), x = E.W / 2 - 60;
  layer(g, cam, 1, (g) => drawFigure(g, { x, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(POSES.point, t), expr: 'smirk', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false }));
  const icons = [(g) => calendar(g, 0, 0, 170, '1980s'), (g) => { gent(g, 0, 20, 70); monocle(g, 0, 20, 70, 1, true); }, (g) => bearBook(g, 0, 0, 150, 'BERENSTEIN', '#3a8a6a')];
  icons.forEach((f, i) => { const k = ease.outBack(prog(t, 0.15 + i * 0.25, 0.55 + i * 0.25)); if (k <= 0) return; const ix = E.W / 2 + (i - 1) * 330, iy = E.H * 0.33 + Math.sin(t * 2 + i) * 14;
    g.save(); g.translate(ix, iy); g.scale(k, k); glow(g, 0, 0, 170, ui.gold, 0.15); f(g); text(g, '?', 95, -110, { size: 90, color: ui.gold, weight: 900, glow: 20, glowColor: alpha(ui.gold, 0.6) }); g.restore(); });
  const kb = ease.outBack(prog(t, tC - 0.1, tC + 0.3)); if (kb > 0) { g.save(); g.translate(E.W / 2 + 260, GY - 470); g.scale(kb * 1.6, kb * 1.6); UI.bubble(g, 0, 0, { w: 150, h: 84 }); g.restore(); }
  label(g, 'WHICH ONE DID YOU GET WRONG?', E.H * 0.12, pop(t, 0.15), ui.gold, V(90, 100));
} });

// s019 — "Follow for more hidden psychology."  end screen
registerShot('s019', { draw(g, t, info) {
  const M = mood('dusk'), ui = S().ui;
  UI.endScreen(g, t, { question: 'Which one fooled you?', cast: CAST, moodColors: [shade(M.sky[0], -0.5), shade(M.sky[1], -0.5), shade(M.wall, -0.3)], rim: M.rim });
  const k = ease.out(prog(t, 0.3, 1.0)), cx = E.W / 2, cy = E.H * 0.47;
  if (k > 0) { glow(g, cx, cy, 340, ui.gold, 0.25 * k); g.save(); g.globalAlpha *= k; gent(g, cx, cy, 140 * k); monocle(g, cx, cy, 140 * k, 1, true); g.restore();
    text(g, '?', cx + 220, cy - 100, { size: 150 * k, color: ui.gold, weight: 900, glow: 26, glowColor: alpha(ui.gold, 0.7) }); }
} });
