// Engine3D.tsx — high-bypass turbofan built from lathe shells + bladed rows, a cutaway clip plane, and particle airflow.
// Engine axis = world X: intake at x≈-4, exhaust at x≈+4. All motion is derived from t (seconds) — no clocks.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { SceneId, SCENES, W, clamp, easeInOut, easeOut, hash, lerp, prog, pw } from './timeline';

// ---------- profiles ([x, r]) ----------
const HUB: [number, number][] = [[-3.95, 0], [-3.82, 0.22], [-3.55, 0.38], [-3.1, 0.45], [-2.75, 0.44], [-2.3, 0.36], [-1.5, 0.34], [0.15, 0.44], [0.45, 0.34], [1.55, 0.34], [1.75, 0.4], [2.9, 0.42], [3.6, 0.25], [4.05, 0]];
const CORE_IN: [number, number][] = [[-1.65, 0.88], [-1.55, 0.86], [-1.2, 0.82], [0.15, 0.6], [0.4, 0.84], [1.5, 0.84], [1.7, 0.66], [2.9, 0.72], [3.3, 0.62]];
const CORE_OUT: [number, number][] = [[3.3, 0.7], [2.0, 0.95], [0.5, 1.08], [-1.0, 1.08], [-1.55, 0.92], [-1.65, 0.88]];
const NAC: [number, number][] = [[-4.05, 1.6], [-3.95, 1.54], [-3.6, 1.5], [-2.6, 1.5], [-1.5, 1.45], [0.9, 1.32], [1.0, 1.36], [0.8, 1.5], [-1.0, 1.78], [-3.2, 1.8], [-3.85, 1.72], [-4.05, 1.62]];
const LINER: [number, number][] = [[0.45, 0.6], [0.55, 0.47], [1.45, 0.45], [1.55, 0.52], [1.55, 0.74], [1.45, 0.79], [0.55, 0.77], [0.45, 0.66], [0.45, 0.6]];
const xr = (p: [number, number][], x: number) => pw(p, x);

// lathe around world X (LatheGeometry spins around Y; rotate the mesh by -90° about Z)
const lathe = (pts: [number, number][], seg = 128) => new THREE.LatheGeometry(pts.map(([x, r]) => new THREE.Vector2(Math.max(r, 0.0001), x)), seg);
const LATHE_ROT: [number, number, number] = [0, 0, -Math.PI / 2];

// a twisted, slightly tapered blade; root at origin, span along +Y, chord along X (before twist)
function bladeGeo(span: number, chord: number, twistRoot: number, twistTip: number, thick = 0.025) {
  const g = new THREE.BoxGeometry(chord, span, thick, 1, 10, 1);
  g.translate(0, span / 2, 0);
  const p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = v.y / span, a = THREE.MathUtils.degToRad(lerp(twistRoot, twistTip, k)), taper = lerp(1, 0.8, k);
    const x = v.x * taper, z = v.z;
    p.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), v.y, x * Math.sin(a) + z * Math.cos(a));
  }
  g.computeVertexNormals();
  return g;
}

type RowProps = { x: number; n: number; chord: number; twist: [number, number]; angle: number; mat: THREE.Material; hub?: number; tip?: number };
const Row: React.FC<RowProps> = ({ x, n, chord, twist, angle, mat, hub, tip }) => {
  const h = hub ?? xr(HUB, x), tp = tip ?? xr(CORE_IN, x) - 0.02;
  const [t0, t1] = twist;
  const geo = useMemo(() => bladeGeo(tp - h, chord, t0, t1), [tp, h, chord, t0, t1]);
  return (
    <group position={[x, 0, 0]} rotation={[angle, 0, 0]}>
      {Array.from({ length: n }, (_, i) => (
        <group key={i} rotation={[(i / n) * Math.PI * 2, 0, 0]}>
          <mesh geometry={geo} material={mat} position={[0, h, 0]} />
        </group>
      ))}
    </group>
  );
};

// ---------- particles ----------
let SPRITE: THREE.Texture | null = null;
const sprite = () => {
  if (SPRITE) return SPRITE;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d')!, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); SPRITE = new THREE.CanvasTexture(c); return SPRITE;
};

const N_CORE = 2600, N_BY = 2200, N = N_CORE + N_BY;
// phase → x: compressor section is "slow" (particles bunch up = compression), exhaust is fast (acceleration)
const CORE_X: [number, number][] = [[0, -9], [0.17, -4], [0.27, -3], [0.36, -1.6], [0.62, 0.2], [0.71, 0.5], [0.79, 1.5], [0.85, 2.9], [1, 11]];
const BY_X: [number, number][] = [[0, -9], [0.3, -3], [0.55, 0.9], [1, 9]];
const CORE_LO: [number, number][] = [[-9, 0.15], [-4.2, 0.3], [-3, 0.47], [-2.3, 0.38], [-1.5, 0.37], [0.15, 0.46], [0.45, 0.5], [1.5, 0.5], [1.75, 0.43], [2.9, 0.45], [3.6, 0.28], [11, 0.1]];
const CORE_HI: [number, number][] = [[-9, 0.95], [-3, 0.9], [-1.55, 0.84], [-1.2, 0.79], [0.15, 0.58], [0.45, 0.7], [1.5, 0.7], [1.7, 0.63], [2.9, 0.69], [3.3, 0.6], [11, 0.85]];
const BY_LO: [number, number][] = [[-9, 0.98], [-3, 0.94], [-1.55, 0.98], [0, 1.12], [0.9, 1.08], [3, 0.94], [9, 0.9]];
const BY_HI: [number, number][] = [[-9, 1.7], [-3.5, 1.45], [-1.5, 1.4], [0.9, 1.28], [3, 1.25], [9, 1.4]];

const Airflow: React.FC<{ t: number; cutK: number; burn: number; coreGain: number; byGain: number }> = ({ t, cutK, burn, coreGain, byGain }) => {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    return g;
  }, []);
  const pos = geo.getAttribute('position') as THREE.BufferAttribute, col = geo.getAttribute('color') as THREE.BufferAttribute;
  const c = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const core = i < N_CORE, s1 = hash(i * 1.37), s2 = hash(i * 2.71 + 5), s3 = hash(i * 0.73 + 11);
    const period = core ? 3.6 + s3 * 0.6 : 2.7 + s3 * 0.4;
    const ph = (((t / period + s1) % 1) + 1) % 1;
    const x = pw(core ? CORE_X : BY_X, ph);
    const lo = pw(core ? CORE_LO : BY_LO, x), hi = pw(core ? CORE_HI : BY_HI, x);
    const r = lerp(lo, hi, 0.12 + 0.76 * s2);
    // swirl behind rotating stages
    const th = s3 * Math.PI * 2 + (core ? 0.35 : 0.15) * clamp((x + 3) / 6) * Math.PI;
    const y = r * Math.cos(th), z = r * Math.sin(th);
    pos.setXYZ(i, x, y, z);
    // colour by stage
    if (core) {
      const hot = burn * clamp((x - 0.45) / 0.5), cool = clamp((x - 3.3) / 6);
      const comp = clamp((x + 1.6) / 1.8);
      c.setRGB(lerp(0.35, 0.85, comp), lerp(0.7, 0.92, comp), 1);
      c.lerp(new THREE.Color(1, 0.62, 0.18), hot);
      if (x > 1.6) c.lerp(new THREE.Color(1, 0.38, 0.12), burn * clamp((x - 1.6) / 1.4) * (1 - cool * 0.5));
    } else c.setRGB(0.35, 0.82, 1);
    const ends = clamp((x + 9) / 2.5) * clamp((10 - x) / 4);
    const front = z > 0.05 ? 1 - cutK * 0.9 : 1;
    const k = ends * front * (core ? coreGain : byGain) * 0.85;
    col.setXYZ(i, c.r * k, c.g * k, c.b * k);
  }
  pos.needsUpdate = true; col.needsUpdate = true;
  return (
    <points geometry={geo} frustumCulled={false}>
      <pointsMaterial size={0.085} map={sprite()} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
};

// ---------- combustion ----------
const N_FLAME = 900;
const Flames: React.FC<{ t: number; burn: number; cutK: number }> = ({ t, burn, cutK }) => {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N_FLAME * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N_FLAME * 3), 3));
    return g;
  }, []);
  const pos = geo.getAttribute('position') as THREE.BufferAttribute, col = geo.getAttribute('color') as THREE.BufferAttribute;
  for (let i = 0; i < N_FLAME; i++) {
    const s1 = hash(i * 3.1 + 1), s2 = hash(i * 7.7 + 2), s3 = hash(i * 1.9 + 3);
    const nozzle = Math.floor(s3 * 18), th = (nozzle / 18) * Math.PI * 2 + (s2 - 0.5) * 0.25;
    const ph = (((t * 1.6 + s1) % 1) + 1) % 1;
    const x = 0.55 + ph * 0.95, spread = 0.03 + ph * 0.09;
    const r = 0.61 + (hash(i * 5.3 + Math.floor(t * 30) * 0.01) - 0.5) * spread * 2;
    const y = r * Math.cos(th), z = r * Math.sin(th);
    pos.setXYZ(i, x, y, z);
    const k = burn * (1 - ph) * (z > 0.05 ? 1 - cutK * 0.9 : 1) * (0.7 + 0.3 * hash(i + Math.floor(t * 30)));
    col.setXYZ(i, 1 * k, lerp(0.85, 0.35, ph) * k, lerp(0.45, 0.05, ph) * k);
  }
  pos.needsUpdate = true; col.needsUpdate = true;
  return (
    <points geometry={geo} frustumCulled={false}>
      <pointsMaterial size={0.12} map={sprite()} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
};

// exhaust plume: stacked additive cones with a flicker
const Plume: React.FC<{ t: number; burn: number }> = ({ t, burn }) => {
  const flick = 0.85 + 0.15 * Math.sin(t * 37) * Math.sin(t * 23.3);
  return (
    <group position={[3.3, 0, 0]}>
      {[0, 1, 2].map((k) => (
        <mesh key={k} rotation={[0, 0, Math.PI / 2]} position={[1.2 + k * 0.5, 0, 0]}>
          <coneGeometry args={[0.6 - k * 0.12, 3 + k * 0.8, 48, 1, true]} />
          <meshBasicMaterial color={k === 0 ? '#ff6a1f' : k === 1 ? '#ffb347' : '#7fbfff'} transparent opacity={burn * flick * (0.16 - k * 0.04)} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

// pulse travelling along the shaft from turbine to fan ("drives the fan")
const ShaftPulse: React.FC<{ t: number }> = ({ t }) => {
  const k = prog(t, W.drives - 0.3, W.drives + 1.2);
  if (k <= 0 || k >= 1) return null;
  const x = lerp(2.4, -3, easeInOut(k));
  return (
    <group>
      {[0, 0.25, 0.5].map((d, i) => (
        <mesh key={i} position={[x + d, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.16, 0.035, 12, 40]} />
          <meshBasicMaterial color="#ffd36b" transparent opacity={(1 - i * 0.35) * Math.sin(k * Math.PI)} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- the engine ----------
export const Engine: React.FC<{ t: number; scene: SceneId }> = ({ t, scene }) => {
  const gl = useThree((s) => s.gl);
  gl.localClippingEnabled = true;

  // cutaway: keep only z <= c. c sweeps 2.2 → 0 during scene B; closes again for the end card.
  const cutK = easeInOut(prog(t, SCENES.B[0] + 0.3, W.suck + 0.4)) * (1 - easeInOut(prog(t, SCENES.H[0], SCENES.H[0] + 1.2)));
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 2.2), []);
  plane.constant = lerp(2.2, 0, cutK);
  const clip = useMemo(() => [plane], [plane]);

  const burn = scene === 'A' || scene === 'B' ? 0.55 : scene === 'C' || scene === 'D' ? 0.35 : scene === 'E' ? lerp(0.35, 1, easeOut(prog(t, W.fuel, W.fuel + 1.2))) : 1;
  const hotGlow = burn * (scene === 'E' || scene === 'F' ? 1 : 0.6);
  const coreGain = scene === 'G' ? lerp(1, 0.25, easeOut(prog(t, W.most, W.most + 0.8))) : 1;
  const byGain = scene === 'C' || scene === 'D' || scene === 'E' || scene === 'F' ? 0.45 : scene === 'G' ? lerp(0.6, 2.4, easeOut(prog(t, W.most, W.most + 0.8))) : 0.9;

  const mats = useMemo(() => {
    const m = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ clippingPlanes: clip, clipShadows: true, side: THREE.DoubleSide, ...o });
    return {
      nacelle: m({ color: '#8e98a6', metalness: 0.45, roughness: 0.45 }),
      lip: m({ color: '#9aa3ae', metalness: 0.9, roughness: 0.25 }),
      core: m({ color: '#5b6470', metalness: 0.7, roughness: 0.4 }),
      hub: m({ color: '#3b424b', metalness: 0.8, roughness: 0.3 }),
      fan: m({ color: '#8a96a6', metalness: 0.85, roughness: 0.3 }),
      comp: m({ color: '#b9c3cf', metalness: 0.9, roughness: 0.22 }),
      stator: m({ color: '#6f7a87', metalness: 0.8, roughness: 0.35 }),
      liner: m({ color: '#7a6a5e', metalness: 0.6, roughness: 0.5, emissive: new THREE.Color('#ff5a1a'), emissiveIntensity: 0 }),
      turb: m({ color: '#8c7a6a', metalness: 0.85, roughness: 0.3, emissive: new THREE.Color('#ff4a12'), emissiveIntensity: 0 }),
      shaft: new THREE.MeshStandardMaterial({ color: '#8a6d3a', metalness: 0.8, roughness: 0.4 }),
      nozzle: m({ color: '#d0b070', metalness: 0.9, roughness: 0.3 }),
    };
  }, [clip]);
  (mats.liner as THREE.MeshStandardMaterial).emissiveIntensity = 0.5 * hotGlow;
  (mats.turb as THREE.MeshStandardMaterial).emissiveIntensity = 0.45 * hotGlow;
  // cut faces read better when the shell is slightly see-through? keep opaque; highlight focus stage instead
  const focus = (id: SceneId) => (scene === id ? 1 : 0);
  (mats.fan as THREE.MeshStandardMaterial).emissive = new THREE.Color('#2a8cff');
  (mats.fan as THREE.MeshStandardMaterial).emissiveIntensity = 0.25 * focus('C') * easeOut(prog(t, W.fan, W.fan + 0.5));
  (mats.comp as THREE.MeshStandardMaterial).emissive = new THREE.Color('#5ab8ff');
  (mats.comp as THREE.MeshStandardMaterial).emissiveIntensity = 0.18 * focus('D') * easeOut(prog(t, W.compressor, W.compressor + 0.5));

  const geos = useMemo(() => ({
    nac: lathe(NAC), coreShell: lathe([...CORE_IN, ...CORE_OUT]), hub: lathe(HUB), liner: lathe(LINER, 96),
  }), []);

  // spin (visual speeds; real ones would strobe at 30 fps)
  const fanA = -t * Math.PI * 2 * 0.9, hpA = -t * Math.PI * 2 * 1.6;

  const compRows = 11, turbRows = 6;
  return (
    <group>
      {/* shells */}
      <mesh geometry={geos.nac} material={mats.nacelle} rotation={LATHE_ROT} />
      <mesh geometry={geos.coreShell} material={mats.core} rotation={LATHE_ROT} />
      <mesh geometry={geos.liner} material={mats.liner} rotation={LATHE_ROT} />
      <group rotation={[fanA, 0, 0]}>
        <mesh geometry={geos.hub} material={mats.hub} rotation={LATHE_ROT} />
      </group>
      {/* intake lip ring */}
      <mesh position={[-4.02, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={mats.lip}>
        <torusGeometry args={[1.58, 0.045, 16, 128]} />
      </mesh>

      {/* shaft (inside the hub; seen once the hub is cut) */}
      <mesh position={[-0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.shaft}>
        <cylinderGeometry args={[0.06, 0.06, 5.8, 24]} />
      </mesh>
      <ShaftPulse t={t} />

      {/* fan */}
      <Row x={-3.0} n={24} chord={0.36} twist={[20, 55]} angle={fanA} mat={mats.fan} hub={0.43} tip={1.47} />
      {/* outlet guide vanes in the bypass duct */}
      <Row x={-2.15} n={40} chord={0.16} twist={[-8, -8]} angle={0} mat={mats.stator} hub={0.98} tip={1.47} />

      {/* compressor: alternating rotor / stator */}
      {Array.from({ length: compRows }, (_, i) => {
        const x = lerp(-1.32, 0.05, i / (compRows - 1)), rotor = i % 2 === 0;
        return <Row key={i} x={x} n={rotor ? 34 : 40} chord={0.1} twist={rotor ? [35, 50] : [-30, -30]} angle={rotor ? (i < 4 ? fanA : hpA) : 0} mat={rotor ? mats.comp : mats.stator} />;
      })}

      {/* fuel nozzles */}
      {Array.from({ length: 18 }, (_, i) => {
        const th = (i / 18) * Math.PI * 2;
        return (
          <mesh key={i} position={[0.48, 0.61 * Math.cos(th), 0.61 * Math.sin(th)]} rotation={[0, 0, Math.PI / 2]} material={mats.nozzle}>
            <cylinderGeometry args={[0.028, 0.02, 0.12, 10]} />
          </mesh>
        );
      })}

      {/* turbine */}
      {Array.from({ length: turbRows }, (_, i) => {
        const x = lerp(1.82, 2.78, i / (turbRows - 1)), rotor = i % 2 === 1;
        return <Row key={i} x={x} n={rotor ? 38 : 44} chord={0.14} twist={rotor ? [-40, -55] : [35, 35]} angle={rotor ? (i < 2 ? hpA : fanA) : 0} mat={rotor ? mats.turb : mats.stator} />;
      })}

      {/* combustion light */}
      <pointLight position={[1.0, 0, 0]} intensity={6 * burn * (0.9 + 0.1 * Math.sin(t * 41))} distance={3.5} color="#ff8a3a" />
      <pointLight position={[3.8, 0, 0]} intensity={3 * burn} distance={4} color="#ff7a30" />

      <Flames t={t} burn={burn} cutK={cutK} />
      <Airflow t={t} cutK={cutK} burn={burn} coreGain={coreGain} byGain={byGain} />
      <Plume t={t} burn={burn} />
    </group>
  );
};

// ---------- camera ----------
// The engine stands upright for 9:16: engine axis X maps to world -Y (intake at top). Keys are authored in ENGINE
// coordinates (x = axial, y = radial, z = towards the cutaway) and converted with toWorld().
export const ENGINE_ROT: [number, number, number] = [0, 0, -Math.PI / 2];
const toWorld = ([x, y, z]: number[]): [number, number, number] => [y, -x, z];
type V3 = [number, number, number];
type Key = [number, V3, V3];
const S = SCENES;
const KEYS: Key[] = [
  [0, [-11, 4.2, 13.5], [-1.6, 0, 0]],
  [S.A[1] - 0.2, [-9.6, 3.2, 12.2], [-1.4, 0, 0]],
  [S.B[0] + 1.6, [0.6, 0.4, 15.5], [0.9, 0, 0]],
  [S.B[1], [0.6, 0.4, 15], [0.9, 0, 0]],
  [S.C[0] + 1.0, [-4.1, 1.05, 5.0], [-3.0, 1.05, 0]],
  [S.C[1], [-4.3, 1.0, 4.5], [-3.0, 1.0, 0]],
  [S.D[0] + 1.0, [-1.0, 0.8, 4.4], [-0.75, 0.75, 0]],
  [S.D[1], [-0.5, 0.75, 4.0], [-0.55, 0.72, 0]],
  [S.E[0] + 1.0, [0.9, 0.7, 4.0], [1.0, 0.68, 0]],
  [S.E[1], [1.1, 0.68, 3.6], [1.0, 0.66, 0]],
  [S.F[0] + 1.0, [2.3, 0.65, 4.4], [2.3, 0.6, 0]],
  [W.drives, [0.4, 0.4, 14.5], [0.6, 0, 0]],
  [W.blasts - 0.2, [0.4, 0.4, 14.2], [0.6, 0, 0]],
  [S.F[1], [4.0, 1.0, 8.5], [4.2, 0, 0]],
  [S.G[0] + 1.0, [-1.0, 3.0, 14.5], [-1.8, 0.6, 0]],
  [S.G[1], [-1.2, 2.6, 14], [-1.6, 0.4, 0]],
  [S.H[0] + 1.2, [9.5, 3.0, 9.0], [1.0, 0, 0]],
  [S.H[1], [10, 2.6, 8], [1.0, 0, 0]],
];

export const CameraRig: React.FC<{ t: number }> = ({ t }) => {
  const cam = useThree((s) => s.camera);
  let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [ta, pa, la] = KEYS[i], [tb, pb, lb] = KEYS[i + 1], k = easeInOut(prog(t, ta, tb));
  const v = (a: number[], b: number[]) => a.map((x, j) => lerp(x, b[j], k));
  const p = toWorld(v(pa, pb)), l = toWorld(v(la, lb));
  // gentle handheld drift
  p[0] += Math.sin(t * 0.7) * 0.05; p[1] += Math.sin(t * 0.9 + 1) * 0.04;
  cam.position.set(...p); cam.lookAt(...l);
  return null;
};
