// shots/02_experiment.js — 1971, Dennis Regan, the stranger, a free soda vs nothing, raffle tickets, "bought more".
import { E, V, S, registerShot, mood, layer, ease, prog, clamp, lerp, seg, rr, glow, alpha, shade, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { lab, labGround } from '../sets/lab.js';
import { sodaCan, tickets } from '../sets/props.js';
import { wt, pop, label } from '../sets/_fx.js';
import { JOE, REGAN, PART } from '../cast.js';

const seated = (g, x, GY, s, M, o = {}) => { g.save(); g.translate(x, 0); g.scale(-1, 1); FX.chair(g, -18 * s, GY, s, shade(M.wall, -0.5)); g.restore();
  drawFigure(g, { x, y: GY, s, facing: -1, outfit: PART, pose: breathe(o.pose || POSES.sit, o.t || 0, 1, 3), expr: o.expr || 'neutral', rim: { color: M.rim, dir: [0, -1], w: 4 }, shadow: false }); };

// s005 — "In 1971,"
registerShot('s005', { draw(g, t, info) {
  const cam = { z: 1 + 0.06 * ease.inOut(t / info.dur) }, ui = S().ui;
  const { GY, M } = lab(g, t, cam);
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 + 40, y: GY, s: 1.6, facing: 1, outfit: REGAN, pose: breathe(POSES.holdFront, t), expr: 'neutral', prop: 'paper', rim: { color: M.rim, dir: [0, -1], w: 4 } }));
  FX.dust(g, t, { count: 30 });
  label(g, '1971', E.H * 0.18, pop(t, wt('1971', info.shot.start, 0.25)), ui.gold, V(200, 230));
} });

// s006 — "psychologist Dennis Regan ran a simple experiment."
registerShot('s006', { draw(g, t, info) {
  const cam = { z: 1.35 + 0.05 * t, y: -60 }, ui = S().ui, g0 = info.shot.start, tD = wt('dennis', g0, 0.27), tE = wt('experiment', g0, 1.97);
  const { GY, M } = lab(g, t, cam), x = E.W / 2 - 80;
  layer(g, cam, 1, (g) => drawFigure(g, { x, y: GY, s: 1.6, facing: 1, outfit: REGAN, pose: breathe(posesAt(t, [[0, POSES.holdFront], [tE - 0.2, POSES.explain]]), t), expr: 'smile', prop: t < tE - 0.2 ? 'paper' : null, rim: { color: M.rim, dir: [0, -1], w: 4 } }));
  label(g, 'DENNIS REGAN', E.H * 0.16, pop(t, tD), ui.cream, V(100, 110));
  label(g, 'EXPERIMENT', E.H * 0.24, pop(t, tE), ui.gold, V(96, 104));
  FX.dust(g, t, { count: 26 });
} });

// s007 — "A stranger left the room and came back"  JOE walks out the door and returns
registerShot('s007', { draw(g, t, info) {
  const cam = { z: 1.05 }, tC = wt('came', info.shot.start, 1.67), dx = E.W / 2 + 330;
  const { GY, M } = lab(g, t, cam);
  const out = ease.inOut(prog(t, 0.1, 1.0)), back = ease.inOut(prog(t, tC - 0.1, info.dur)), away = t > 1.0 && t < tC - 0.1;
  const jx = t < tC - 0.1 ? lerp(E.W / 2 - 40, dx, out) : lerp(dx, E.W / 2 + 120, back), open = clamp(Math.min(prog(t, 0.6, 0.9), 1 - prog(t, 1.05, 1.3)) + Math.min(prog(t, tC - 0.3, tC - 0.1), 1 - prog(t, tC + 0.2, tC + 0.45)));
  layer(g, cam, 0.8, (g) => FX.door(g, { x: dx - 110, y: GY - 20, w: 220, h: 440, color: shade(M.wall, -0.25), open, light: M.practical }));
  layer(g, cam, 1, (g) => {
    seated(g, E.W / 2 - 300, GY, 1.6, M, { t });
    if (!away) drawFigure(g, { x: jx, y: GY, s: 1.6, facing: t < tC - 0.1 ? 1 : -1, outfit: JOE, pose: walkPose(t * 2 * Math.PI * 0.9), expr: 'smile', rim: { color: M.rim, dir: [0, -1], w: 4 } });
  });
  label(g, 'A STRANGER', E.H * 0.16, pop(t, 0.15), S().ui.cream, V(100, 110));
} });

// s008 — "with a free soda for some people, and nothing for others."  split: soda (top) vs nothing (bottom)
registerShot('s008', { draw(g, t, info) {
  const ui = S().ui, half = E.H / 2, g0 = info.shot.start, tS = wt('soda', g0, 0.35), tN = wt('nothing', g0, 1.97);
  g.fillStyle = S().ink; g.fillRect(0, 0, E.W, E.H);
  const panel = (top, give, tm) => {
    g.save(); g.beginPath(); g.rect(0, top, E.W, half); g.clip(); g.translate(0, top + 620 - labGround());
    const { GY, M } = lab(g, t, { z: 1.0 });
    seated(g, E.W / 2 - 200, GY, 1.4, M, { t, expr: give && t > tm ? 'happy' : 'neutral', pose: give && t > tm ? POSES.holdFront : POSES.sit });
    drawFigure(g, { x: E.W / 2 + 140, y: GY, s: 1.4, facing: -1, outfit: JOE, pose: breathe(posesAt(t, [[0, POSES.stand], [tm - 0.3, POSES.holdFront]]), t), expr: 'smile', rim: { color: M.rim, dir: [0, -1], w: 4 } });
    if (give) { const k = ease.inOut(prog(t, tm - 0.2, tm + 0.3)); glow(g, lerp(E.W / 2 + 90, E.W / 2 - 130, k), GY - 230, 120, ui.gold, 0.4); sodaCan(g, lerp(E.W / 2 + 90, E.W / 2 - 130, k), GY - 170, 1.3); }
    else { const k = pop(t, tm); if (k > 0) { const X = E.W / 2 - 20, Y = GY - 260, s = 50 * k; seg(g, [[X - s, Y - s], [X + s, Y + s]], 14, ui.accent); seg(g, [[X + s, Y - s], [X - s, Y + s]], 14, ui.accent); } }
    g.restore();
  };
  panel(0, true, tS); panel(half, false, tN);
  g.fillStyle = alpha(ui.gold, 0.85); g.fillRect(0, half - 3, E.W, 6);
  label(g, 'FREE SODA', 120, pop(t, tS), ui.gold, V(96, 100));
  label(g, 'NOTHING', half + 120, pop(t, tN), ui.accent, V(96, 100));
} });

// s009 — "Later, he asked everyone to buy raffle tickets."
registerShot('s009', { draw(g, t, info) {
  const cam = { z: 1.15 + 0.04 * t, y: -40 }, ui = S().ui, tT = wt('tickets', info.shot.start, 2.13);
  const { GY, M } = lab(g, t, cam);
  layer(g, cam, 1, (g) => {
    seated(g, E.W / 2 - 230, GY, 1.7, M, { t, expr: 'thinking' });
    drawFigure(g, { x: E.W / 2 + 180, y: GY, s: 1.7, facing: -1, outfit: JOE, pose: breathe(POSES.holdFront, t), expr: 'smile', rim: { color: M.rim, dir: [0, -1], w: 4 } });
    tickets(g, E.W / 2 - 20, GY - 300, 1.0, ease.out(prog(t, 0.4, 2.2)));
  });
  label(g, 'RAFFLE TICKETS', E.H * 0.16, pop(t, tT), ui.gold, V(96, 100));
} });

// s010 — "The people who got the free soda bought more."  two bars, no numbers (direction only)
registerShot('s010', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tM = wt('more', info.shot.start, 2.09);
  const base = E.H * 0.62, w = 260, k1 = ease.out(prog(t, 0.3, 1.6)), k2 = ease.out(prog(t, 0.5, 1.4));
  seg(g, [[120, base], [E.W - 120, base]], 4, alpha(c, 0.7));
  const bar = (x, h, col, lab, icon) => { rr(g, x - w / 2, base - h, w, h, 14); g.fillStyle = col; g.fill(); text(g, lab, x, base + 70, { size: 44, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 }); icon(x, base - h - 30); };
  bar(E.W / 2 - 190, 620 * k1, ui.gold, 'FREE SODA', (x, y) => sodaCan(g, x, y, 0.9));
  bar(E.W / 2 + 190, 320 * k2, alpha(c, 0.6), 'NO SODA', () => {});
  text(g, 'TICKETS BOUGHT', E.W / 2, base + 140, { size: 34, color: alpha(c, 0.8), font: FONTS.ui, weight: 900, spacing: 3 });
  label(g, 'BOUGHT MORE', E.H * 0.13, pop(t, tM), ui.gold, V(110, 120));
} });
