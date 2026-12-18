// shots/01_gift.js — the free gift, the feeling of owing, reciprocity, "some people use it on purpose".
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, glow, alpha, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { room } from '../sets/room.js';
import { giftBox, chain, scales } from '../sets/props.js';
import { wt, pop, label } from '../sets/_fx.js';
import { YOU, GIVER } from '../cast.js';

const S2 = 2.2, xs = () => ({ you: E.W / 2 - 210, giver: E.W / 2 + 210 });

// s001 — "Someone hands you a free gift."
registerShot('s001', { draw(g, t, info) {
  const cam = { z: 1.04 + 0.05 * ease.inOut(t / info.dur), x: -10 }, ui = S().ui, tG = wt('gift', info.shot.start, 1.24);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), { you, giver } = xs();
  const k = ease.inOut(prog(t, 0.3, tG)), handY = GY - 152 * S2 + 40;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: giver, y: GY, s: S2, facing: -1, outfit: GIVER, pose: breathe(POSES.holdFront, t, 1, 2), expr: 'smile', rim: { color: M.rim, dir: [-1, -0.4], w: 5 } });
    drawFigure(g, { x: you, y: GY, s: S2, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [tG - 0.3, POSES.holdFront]]), t, 1, 1), expr: t < tG ? 'surprised' : 'happy', rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    const gx = lerp(giver - 60, you + 80, k); glow(g, gx, handY - 50, 160, ui.gold, 0.35); giftBox(g, gx, handY, 1.1);
  });
  FX.dust(g, t, { count: 26, color: '#ffe2b0', a: 0.35 });
} });

// s002 — "And suddenly, you feel like you owe them."  a chain appears from the gift back to the giver
registerShot('s002', { draw(g, t, info) {
  const cam = { z: 1.09 + 0.04 * t, x: -30 }, ui = S().ui, tO = wt('owe', info.shot.start, 1.88);
  const { GY, M } = room(g, t, cam, { mood: 'interiorWarm' }), { you, giver } = xs(), handY = GY - 152 * S2 + 40;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: giver, y: GY, s: S2, facing: -1, outfit: GIVER, pose: breathe(POSES.crossArms, t, 1, 2), expr: t < tO ? 'smile' : 'smirk', rim: { color: M.rim, dir: [-1, -0.4], w: 5 } });
    drawFigure(g, { x: you, y: GY, s: S2, facing: 1, outfit: YOU, pose: breathe(POSES.holdFront, t, 1, 1), expr: t < tO - 0.4 ? 'happy' : 'worried', look: [0.4, 0.4], rim: { color: M.rim, dir: [1, -0.4], w: 5 } });
    giftBox(g, you + 80, handY, 1.1);
    const k = ease.out(prog(t, tO - 0.5, tO + 0.3)); chain(g, you + 80, handY - 50, lerp(you + 80, giver - 40, k), GY - 140 * S2, 60, ui.gold, { a: k, n: 10 });
  });
  label(g, 'I OWE THEM?', E.H * 0.17, pop(t, tO), ui.gold, V(110, 120));
} });

// s003 — "There's a name for that feeling. It's called reciprocity."  balance scales tip
registerShot('s003', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tR = wt('reciprocity', info.shot.start, 2.41);
  const tilt = 0.32 * ease.outBack(prog(t, 0.4, 1.2)) * (1 - 0.15 * Math.sin(t * 3) * prog(t, 1.2, 1.6));
  scales(g, E.W / 2, E.H * 0.42, 300, tilt, c, (x, y) => giftBox(g, x, y, 0.9), (x, y) => {});
  label(g, 'RECIPROCITY', E.H * 0.2, pop(t, tR), ui.gold, V(110, 116));
  if (tilt > 0.05) label(g, 'YOU OWE', E.H * 0.79 - 160, clamp(prog(t, 0.9, 1.3)), ui.cream, V(80, 90));
} });

// s004 — "And some people use it on purpose."  the giver's smirking face, gifts orbiting
registerShot('s004', { draw(g, t, info) {
  const M = mood('interiorWarm'), ui = S().ui;
  blurLayer(g, 14, (g) => room(g, t, { z: 1.5, x: 100, y: -180 }, { mood: 'interiorWarm' })); veil(g, '#14100a', 0.4);
  const r = V(300, 340) * (1 + 0.04 * t), cy = E.H * 0.52;
  bigFace(g, E.W / 2, cy, r, { outfit: GIVER, expr: t < 0.6 ? 'smile' : 'smirk', look: [-0.3, 0.1], rimColor: M.rim, rimSide: -1, blink: (t % 2.9) > 2.8 });
  const rd = rng(3); for (let i = 0; i < 6; i++) { const a = rd() * 6.28 + t * 0.6, d = r * (1.25 + rd() * 0.3); giftBox(g, E.W / 2 + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, 0.55 + rd() * 0.3, { a: clamp((t - i * 0.12) / 0.3) }); }
} });
