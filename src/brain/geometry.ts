// geometry.ts — procedural data (built once, deterministic): particle brain, neuron network, firing path, star field.
import * as THREE from 'three';
import { rng } from './timeline';

// ---------- brain: points on a two-hemisphere folded surface + cerebellum + stem ----------
// regions: 0 frontal, 1 parietal, 2 occipital, 3 temporal, 4 cerebellum, 5 stem.  +z = front of the head.
export type Brain = { pos: Float32Array; region: Uint8Array; patch: Uint8Array; rand: Float32Array; count: number };
let BRAIN: Brain | null = null;
export function brainData(): Brain {
  if (BRAIN) return BRAIN;
  const count = 16000, r = rng(42), pos = new Float32Array(count * 3), region = new Uint8Array(count), patch = new Uint8Array(count), rand = new Float32Array(count);
  let i = 0;
  while (i < count) {
    const kind = r(); let x: number, y: number, z: number, reg: number;
    if (kind < 0.84) {
      const side = r() < 0.5 ? -1 : 1, u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const dx = s * Math.cos(th), dy = u, dz = s * Math.sin(th);
      const shell = r() < 0.82 ? 1 : Math.cbrt(r());
      const fold = 1 + 0.075 * Math.sin(dz * 15 + dy * 9 + side) * Math.sin(dy * 12 - dz * 7 + dx * 3);
      const rad = shell * fold;
      x = side * 0.47 + dx * 0.5 * rad;
      if (side * x < 0.035) continue;                               // midline gap between hemispheres
      y = dy * 0.62 * rad + 0.05; z = dz * 0.95 * rad;
      if (y < -0.32) y = -0.32 + (y + 0.32) * 0.35;                // flatter underside
      reg = z > 0.35 ? 0 : z < -0.55 ? 2 : y < -0.05 ? 3 : 1;
    } else if (kind < 0.95) {
      const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), rad = r() < 0.85 ? 1 : Math.cbrt(r());
      x = s * Math.cos(th) * 0.52 * rad; y = -0.42 + u * 0.2 * rad; z = -0.6 + s * Math.sin(th) * 0.3 * rad; reg = 4;
    } else {
      const a = r() * Math.PI * 2, rr = 0.1 * Math.sqrt(r()), h = r();
      x = Math.cos(a) * rr; z = -0.22 + Math.sin(a) * rr - h * 0.12; y = -0.32 - h * 0.6; reg = 5;
    }
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; region[i] = reg; rand[i] = r(); i++;
  }
  // the "10%" patch: the 10% of points closest to one spot on the upper-left frontal lobe
  const cx = -0.6, cy = 0.32, cz = 0.5;
  const d = Array.from({ length: count }, (_, k) => [Math.hypot(pos[k * 3] - cx, pos[k * 3 + 1] - cy, pos[k * 3 + 2] - cz), k]).sort((a, b) => a[0] - b[0]);
  for (let k = 0; k < Math.floor(count * 0.1); k++) patch[d[k][1]] = 1;
  BRAIN = { pos, region, patch, rand, count };
  return BRAIN;
}

// ---------- neuron network ----------
export type Net = { nodes: Float32Array; n: number; edges: Uint16Array; m: number; rand: Float32Array; path: number[] };
let NET: Net | null = null;
export function netData(): Net {
  if (NET) return NET;
  const n = 760, r = rng(7), nodes = new Float32Array(n * 3), rand = new Float32Array(n);
  for (let i = 0; i < n; i++) { nodes[i * 3] = (r() - 0.5) * 4.6; nodes[i * 3 + 1] = (r() - 0.5) * 8.0; nodes[i * 3 + 2] = 2 - r() * 34; rand[i] = r(); }
  const P = (i: number) => new THREE.Vector3(nodes[i * 3], nodes[i * 3 + 1], nodes[i * 3 + 2]);
  const list: number[] = [], seen = new Set<string>(), adj: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    const pi = P(i), near = [] as [number, number][];
    for (let j = 0; j < n; j++) if (j !== i) { const dd = pi.distanceTo(P(j)); if (dd < 1.9) near.push([dd, j]); }
    near.sort((a, b) => a[0] - b[0]);
    for (const [, j] of near.slice(0, 3)) { const key = i < j ? `${i}-${j}` : `${j}-${i}`; if (!seen.has(key)) { seen.add(key); list.push(i, j); adj[i].push(j); adj[j].push(i); } }
  }
  // a clean firing path for the payoff: greedy walk from lower-left to upper-right inside the view
  const target = new THREE.Vector3(1.3, 2.2, -10), start = new THREE.Vector3(-1.4, -2.2, -9);
  let cur = 0, best = 1e9; for (let i = 0; i < n; i++) { const dd = P(i).distanceTo(start); if (dd < best) { best = dd; cur = i; } }
  const path = [cur], used = new Set([cur]);
  for (let h = 0; h < 18; h++) {
    let nxt = -1, bd = P(cur).distanceTo(target);
    for (const j of adj[cur]) if (!used.has(j)) { const dd = P(j).distanceTo(target); if (dd < bd) { bd = dd; nxt = j; } }
    if (nxt < 0) break; path.push(nxt); used.add(nxt); cur = nxt;
  }
  NET = { nodes, n, edges: Uint16Array.from(list), m: list.length / 2, rand, path };
  return NET;
}

// ---------- stars ----------
let STARS: Float32Array | null = null;
export function starData(): Float32Array {
  if (STARS) return STARS;
  const r = rng(3), n = 900, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), R = 40 + r() * 10; a[i * 3] = s * Math.cos(th) * R; a[i * 3 + 1] = u * R; a[i * 3 + 2] = s * Math.sin(th) * R; }
  STARS = a; return a;
}

// soft round sprite for points
let SPRITE: THREE.Texture | null = null;
export function sprite(): THREE.Texture {
  if (SPRITE) return SPRITE;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); SPRITE = new THREE.CanvasTexture(c); return SPRITE;
}
