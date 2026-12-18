// shots/01_drawer.js — the phone goes in the drawer (s001–s003) and comes back out on your terms (s018–s019).
import { E, V, S, registerShot, mood, layer, ease, prog, clamp, lerp, rr, glow, alpha, shade, circle, seg, rng, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { bedroom, nightstand } from '../sets/bedroom.js';
import { phone } from '../sets/phone.js';
import { blurLayer, veil } from '/engine/core.js';
import { room } from '../sets/room.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, FRIEND } from '../cast.js';

const SIT_PHONE = { ...POSES.sit, eF: [22, -118], hF: [34, -150] };
const SIT_REACH = { ...POSES.sit, eF: [40, -120], hF: [78, -112] };
const NS = () => E.W / 2 + 60;

// s001 — "What if you put your phone in a drawer for thirty days?"
registerShot('s001', { draw(g, t, info) {
  const g0 = info.shot.start, tD = wt('drawer', g0, 1.36), cam = { z: 1.05 + 0.06 * ease.inOut(t / info.dur), x: -30 }, ui = S().ui;
  const { GY, M } = bedroom(g, t, cam, { mood: 'interiorCool' });
  const open = ease.out(prog(t, tD - 0.5, tD - 0.05)) * (1 - ease.inOut(prog(t, tD + 0.55, tD + 1.0))), inDrawer = t > tD - 0.1;
  const lit = inDrawer ? 1 - prog(t, tD - 0.1, tD + 0.5) : 1, x = E.W / 2 - 250, s = 2.1;
  layer(g, cam, 1, (g) => {
    nightstand(g, NS(), GY, 1.3, open, M, { phone: inDrawer, phoneLit: lit });
    glow(g, x + 70, GY - 300, 380, '#9fd8ff', 0.4 * lit);
    drawFigure(g, { x, y: GY, s, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, SIT_PHONE], [tD - 0.55, SIT_REACH], [tD + 0.6, POSES.sit]]), t), expr: inDrawer ? 'neutral' : 'worried', prop: inDrawer ? null : 'phone', rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false });
  });
  FX.dust(g, t, { count: 24, color: '#d8c8ff', a: 0.3 });
  label(g, '30 DAYS?', E.H * 0.16, pop(t, wt('thirty', g0, 1.98)), ui.gold, V(150, 170));
} });

// s002 — "No scrolling. No notifications."  the feed freezes, the badges vanish, the screen goes dark
registerShot('s002', { draw(g, t, info) {
  const M = mood('interiorCool'), ui = S().ui, g0 = info.shot.start, tS = wt('scrolling', g0, 0.36), tN = wt('notifications', g0, 1.36);
  blurLayer(g, 14, (g) => room(g, t, { z: 1.4 }, { mood: 'interiorCool' })); veil(g, '#08060e', 0.5);
  const lit = 1 - 0.8 * prog(t, tN + 0.6, tN + 1.1), scroll = 520 * Math.min(t, tS + 0.25);
  phone(g, E.W / 2, E.H * 0.5, 600, 1060, M, (g, x, y, w, h) => {
    for (let i = 0; i < 9; i++) { const cy = y + 120 + i * 200 - (scroll % 200) - Math.floor(scroll / 200) * 0; const yy = cy - Math.floor(scroll / 200) * 0;
      rr(g, x + 40, yy, w - 80, 170, 18); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(g, x + 60, yy + 20, 130, 130, 12); g.fillStyle = alpha(['#f29ac0', '#9fd8ff', '#ffd27a'][i % 3], 0.6); g.fill();
      seg(g, [[x + 215, yy + 50], [x + w - 70, yy + 50]], 12, 'rgba(255,255,255,.35)'); seg(g, [[x + 215, yy + 95], [x + w - 140, yy + 95]], 10, 'rgba(255,255,255,.2)'); }
    if (t > tS + 0.25) { g.fillStyle = `rgba(0,0,0,${0.45 * prog(t, tS + 0.25, tS + 0.6)})`; g.fillRect(x, y, w, h); }
    const rd = rng(5); for (let i = 0; i < 7; i++) { const bx = x + 80 + rd() * (w - 160), by = y + 150 + rd() * (h - 300), st = tN - 0.4 + i * 0.07, k = ease.outBack(prog(t, st, st + 0.2)) * (1 - prog(t, tN + 0.45, tN + 0.7));
      if (k > 0) { circle(g, bx, by, 34 * k, '#ff4a5e'); text(g, String(1 + (i * 3) % 9), bx, by + 2, { size: 34 * k, color: '#fff', font: FONTS.ui, weight: 900 }); } }
    if (lit < 1) { g.fillStyle = `rgba(0,0,0,${1 - lit})`; g.fillRect(x, y, w, h); }
  }, { time: '9:41 PM', lit });
  label(g, 'NO SCROLLING', E.H * 0.1, pop(t, tS), ui.cream, V(110, 120));
  label(g, 'NO NOTIFICATIONS', E.H * 0.18, pop(t, tN), ui.accent, V(100, 110));
} });

// s003 — "Nothing."  the closed drawer in a silent room
registerShot('s003', { draw(g, t, info) {
  const cam = { z: 1.4 + 0.05 * t, x: 120, y: 120 };
  const { GY, M } = bedroom(g, t, cam, { mood: 'interiorCool' });
  layer(g, cam, 1, (g) => { nightstand(g, NS(), GY, 1.3, 0, M); drawFigure(g, { x: E.W / 2 - 250, y: GY, s: 2.1, facing: 1, outfit: YOU, pose: breathe(POSES.sit, t, 0.6), expr: 'neutral', look: [0.7, 0.3], rim: { color: M.rim, dir: [1, -0.4], w: 5 }, shadow: false, blink: (t % 1.2) > 1.1 }); });
  FX.dust(g, t, { count: 40, color: '#d8c8ff', a: 0.35 });
} });

// s018 — "So the real win isn't zero phone."  evening: you open the drawer and look at the phone
registerShot('s018', { draw(g, t, info) {
  const g0 = info.shot.start, tW = wt('win', g0, 0.69), cam = { z: 1.08 + 0.05 * t, x: 60 }, ui = S().ui;
  const { GY, M } = bedroom(g, t, cam, { mood: 'interiorWarm' }), open = ease.out(prog(t, tW - 0.2, tW + 0.4));
  layer(g, cam, 1, (g) => {
    nightstand(g, NS(), GY, 1.3, open, M, { phone: true, phoneLit: open, glowColor: '#ffd27a' });
    drawFigure(g, { x: E.W / 2 - 80, y: GY, s: 2.2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tW - 0.3, POSES.reach], [tW + 0.6, POSES.think]]), t), expr: 'thinking', look: [0.6, 0.6], rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
  });
  FX.dust(g, t, { count: 26, color: '#ffe2b0', a: 0.35 });
  label(g, 'NOT ZERO PHONE', E.H * 0.16, pop(t, wt('zero', g0, 1.57)), ui.gold, V(120, 130));
} });

// s019 — "It's deciding when you pick it up, instead of letting it decide for you."
registerShot('s019', { draw(g, t, info) {
  const g0 = info.shot.start, tDe = wt('deciding', g0, 0.31), tWh = wt('when', g0, 0.73), tL = wt('letting', g0, 2.61), ui = S().ui;
  const cam = { z: 1.06 + 0.03 * t, x: -20 }, { GY, M } = bedroom(g, t, cam, { mood: 'interiorWarm' });
  const holding = t >= tDe && t < tL + 0.3, placed = t >= tL + 0.3, fIn = ease.inOut(prog(t, tL + 0.2, info.dur - 0.3)), x = E.W / 2 - 40;
  layer(g, cam, 1, (g) => {
    const top = nightstand(g, NS(), GY, 1.3, 0, M).top;
    if (placed) { rr(g, NS() - 45, top - 12, 90, 14, 5); g.fillStyle = '#0c0c12'; g.fill(); }
    if (holding) glow(g, x + 70, GY - 360, 260, '#ffd27a', 0.45);
    drawFigure(g, { x, y: GY, s: 2.2, facing: placed ? -1 : 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tDe - 0.2, POSES.holdFront], [tL + 0.1, POSES.reach], [tL + 0.4, POSES.wave]]), t), expr: placed ? 'happy' : 'smile', prop: holding ? 'phone' : null, rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    if (fIn > 0) drawFigure(g, { x: lerp(-120, E.W / 2 - 330, fIn), y: GY, s: 2.2, facing: 1, outfit: FRIEND, pose: fIn < 1 ? walkPose(t * 6) : breathe(POSES.wave, t), expr: 'happy', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    const kc = ease.outBack(prog(t, tWh, tWh + 0.35)) * (1 - prog(t, tL, tL + 0.3));            // a glowing clock: you choose the time
    if (kc > 0) { const cx = x + 90, cy = GY - 560; glow(g, cx, cy, 120 * kc, ui.gold, 0.5); FX.clock(g, cx, cy, 44 * kc, 7 * 3600 + t * 60, { face: '#fff4dc' }); }
  });
  label(g, 'YOU DECIDE WHEN', E.H * 0.11, pop(t, tDe), ui.gold, V(110, 120));
  label(g, 'NOT THE PHONE', E.H * 0.19, pop(t, tL), ui.cream, V(110, 120));
  FX.dust(g, t, { count: 26, color: '#ffe2b0', a: 0.35 });
} });
