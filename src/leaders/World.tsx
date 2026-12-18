// World.tsx — one 3D world per scene, a person (YOU, red hoodie) in every one. Everything is a pure function of `t`.
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { Person, POSES, solve, mixPose, posesAt, breathe, walkPose, Pose } from '../brain/character';
import { Floor, Glow, Bed, Window } from '../brain/props3d';
import { Stars } from '../brain/Scene3D';
import { Leader, ringPos, Table, slideT, Envelope, Newspaper, Crown, Pipe, CoinFall, CoinFlow, Hospital, School, WaterTower, Street, Signal, Box, GlobeHolo, Threat, Pillar, warmColor } from './props';
import { SceneId, SCENES, W, local, dur, prog, lerp, clamp, easeInOut, easeOut, easeOutBack, hash, warmth } from './timeline';

type V3 = [number, number, number];
const DEG = Math.PI / 180;
const PHONE: Pose = { ...POSES.stand, head: 0.35, arms: [{ p: 1.05, r: 0.12, ep: 1.0, er: 0.1 }, { p: 1.05, r: 0.12, ep: 1.0, er: -0.1 }] };
const HOLD: Pose = { ...POSES.stand, arms: [{ p: 0.95, r: 0.12, ep: 0.5, er: 0.2 }, { p: 0.95, r: 0.12, ep: 0.5, er: -0.2 }] };
const HOODS = ['#d64a33', '#2a9d8f', '#8a5ad6', '#e9a23b'];
const GLOWS = ['#ff6a6a', '#6aa8ff', '#ffc552', '#7cff9b', '#ff7ad9', '#7fe8ff'];

// ---------- camera ----------
export function cameraFor(t: number, scene: SceneId): [V3, V3] {
  const lt = local(t, scene), p = easeInOut(prog(lt, 0, dur(scene)));
  switch (scene) {
    case 'A': return [[lerp(3.0, 2.6, p), 1.7, lerp(3.4, 3.0, p)], [0.35, 0.95, 0.2]];
    case 'B': return [[0, lerp(6.0, 5.5, p), lerp(5.4, 4.9, p)], [0, 0.5, 0]];
    case 'C1': return [[lerp(1.5, 1.2, p), 1.5, lerp(4.6, 4.1, p)], [0.0, 1.0, 0]];
    case 'C2': return [[lerp(0.5, 0.2, p), 1.35, lerp(5.2, 4.7, p)], [0.0, 0.9, 0]];
    case 'C3': return [[0, 1.8, lerp(6.4, 5.8, p)], [0, 0.9, -0.5]];
    case 'D1': return [[lerp(-0.6, 0.2, p), 1.45, lerp(4.4, 3.9, p)], [0, 1.0, -1.2]];
    case 'D2': return [[lerp(1.6, 0.6, p), 1.4, 4.2], [0, 1.0, 0]];
    case 'D3': return [[lerp(-0.4, 0.4, p), 1.45, 4.3], [0, 1.0, 0]];
    case 'E1': return [[lerp(-1.7, -1.2, p), 2.7, lerp(6.6, 6.1, p)], [-0.8, 1.0, 0]];
    case 'E2': return [[lerp(-1.5, -0.9, p), 2.6, lerp(6.4, 5.9, p)], [-0.7, 1.1, 0]];
    case 'E3': return [[lerp(1.4, 2.2, p), lerp(4.2, 3.8, p), lerp(6.4, 5.8, p)], [0, 0.9, 0]];
    case 'F1': return [[lerp(-0.6, 0.6, p), lerp(4.6, 4.2, p), lerp(6.6, 6.0, p)], [0, 0.8, 0]];
    case 'F2': return [[0, 3.2, lerp(6.4, 5.8, p)], [0, 1.0, 0]];
    case 'F3': return [[lerp(0.8, -0.4, p), 3.2, 6.0], [0, 1.0, 0]];
    case 'G1': return [[lerp(1.3, 0.9, p), 1.6, lerp(4.8, 4.3, p)], [0.2, 1.0, 0]];
    case 'G2': return [[0, lerp(1.2, 1.6, p), lerp(6.8, 6.3, p)], [0, lerp(1.2, 1.4, p), 0]];
    case 'G3': return [[lerp(0, 0.5, p), 2.4, 6.6], [0, 2.1, 0]];
    case 'H': return [[lerp(0.3, 0.1, p), 1.3, lerp(4.6, 4.2, p)], [0, 1.3, 0]];
  }
}
export function CameraRig({ t, scene }: { t: number; scene: SceneId }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const [pos, look] = cameraFor(t, scene);
  camera.position.set(...pos); camera.lookAt(...look); camera.updateProjectionMatrix();
  return null;
}
export const bgFor = (scene: SceneId) => (scene === 'H' ? '#2a1228' : '#03060d');

const You = ({ pose, pos = [0, 0, 0] as V3, rot = [0, 0, 0] as V3, look = {} }: { pose: Pose; pos?: V3; rot?: V3; look?: object }) => <Person j={solve(pose, pos, rot)} look={look} />;
const Other = ({ pose, pos, yaw = 0, hood }: { pose: Pose; pos: V3; yaw?: number; hood: string }) => <Person j={solve(pose, pos, [0, yaw, 0])} look={{ hoodie: hood, skin: '#c89a77' }} />;

// ---------- scenes ----------
export function World({ t, scene }: { t: number; scene: SceneId }) {
  const lt = local(t, scene), warm = warmth(t);
  switch (scene) {
    case 'A': { // waking up; a phone buzzes with a headline
      const k = easeInOut(prog(t, 1.0, 2.5)), up = prog(t, 3.0, 3.5), buzz = t > 3.5 ? 1 : 0;
      const base = mixPose(POSES.lie, POSES.stand, k), pose = mixPose(base, PHONE, up);
      const j = solve(breathe(pose, t), [lerp(0, 0.95, k), lerp(0.58, 0, k), lerp(0.95, 0.35, k)], [-Math.PI / 2 * (1 - k), lerp(0, 0.5, k), 0]);
      const phonePos = j.lHand.clone().add(j.rHand).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.03, 0.04));
      return <group><Floor /><Window position={[0, 1.6, -1.7]} sunK={0.35} /><Bed />
        {k < 0.6 && <mesh position={[0, 0.66, 0.32]}><boxGeometry args={[1.12, 0.2, 1.55]} /><meshStandardMaterial color="#3a4a6e" roughness={0.9} /></mesh>}
        <Person j={j} look={{ headGlow: buzz * 0.25 }} />
        {up > 0.5 && <group position={phonePos}><mesh rotation={[-0.5, 0, 0]}><boxGeometry args={[0.075, 0.14, 0.01]} /><meshStandardMaterial color="#111" emissive="#7fe8ff" emissiveIntensity={buzz ? 1.4 : 0.4} /></mesh>{buzz > 0 && <Glow position={[0, 0.05, 0.1]} size={0.9} color="#7fe8ff" opacity={0.7} />}</group>}</group>;
    }
    case 'B': { // round table: a bribe, a scandal, a power grab are all pushed back
      const n = 7, youSlot = 5, giver = ringPos(2, n, 1.7, 0.45), centerY = 0.82;
      const edge = new THREE.Vector3(Math.sin(giver.a), 0, Math.cos(giver.a)).multiplyScalar(0.8);
      const items = [{ t0: W.bribes - 0.1, el: (p: V3) => <Envelope pos={p} /> }, { t0: W.scandals - 0.1, el: (p: V3) => <Newspaper pos={p} /> }, { t0: W.grabs - 0.5, el: (p: V3) => <Crown pos={p} /> }];
      return <group><Floor /><Table warm={warm} />
        {Array.from({ length: n }, (_, i) => { if (i === youSlot) return null; const r = ringPos(i, n, 1.7, 0.45), sl = i === 2 ? items.some((it) => t >= it.t0 && t < it.t0 + 1.0) : false;
          return <Leader key={i} i={i} pos={r.pos} yaw={r.yaw} pose={sl ? POSES.point : i % 2 ? POSES.shrug : breathe(POSES.stand, t + i)} />; })}
        {(() => { const r = ringPos(youSlot, n, 1.7, 0.45); return <You pose={breathe(POSES.stand, t)} pos={r.pos} rot={[0, r.yaw, 0]} />; })()}
        {items.map((it, i) => { if (t < it.t0 || t > it.t0 + 1.0) return null; const k = slideT(t, it.t0, 1.0), p = edge.clone().multiplyScalar(1 - 0.85 * k); return <group key={i} position={[p.x, centerY + 0.08, p.z]} scale={2.6}>{it.el([0, 0, 0])}</group>; })}
        {items.map((it, i) => { const rej = Math.max(0, 1 - Math.abs(t - (it.t0 + 0.5)) / 0.25); return rej > 0 ? <Glow key={i} position={[0, 0.95, 0]} size={1.6 * rej} color="#ff4a4a" opacity={0.9 * rej} /> : null; })}</group>;
    }
    case 'C1': { // the money stops leaking
      const cr = [-1.1, -0.35, 0.4], sealed = prog(t, W.stops, W.stops + 0.35);
      return <group><Floor />
        <mesh position={[-0.35, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.9, 32]} /><meshBasicMaterial color="#120406" /></mesh>
        <Pipe cracks={cr} sealed={sealed} x0={-2.6} x1={1.3} />
        {cr.map((x, i) => <CoinFall key={i} t={t} x={x} y0={1.4} floor={0.05} until={W.stops} seed={i * 11} />)}
        {sealed > 0 && cr.map((x, i) => <Glow key={i} position={[x, 1.4, 0.1]} size={1.2 * (1 - sealed * 0.3)} color="#ffd27a" opacity={0.8 * Math.max(0, 1 - prog(t, W.stops + 0.4, W.stops + 1.4))} />)}
        <You pose={breathe(posesAt(t, [[0, POSES.stand], [W.stops - 0.3, POSES.point]]), t)} pos={[0.55, 0, 0.9]} rot={[0, -0.7, 0]} look={{ headGlow: sealed * 0.4, headGlowColor: '#ffd27a' }} /></group>;
    }
    case 'C2': { // corruption: trillions pour into a drain every year
      const cr = [-1.6, -0.9, -0.2, 0.5, 1.2];
      return <group><Floor />
        <mesh position={[-0.2, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.5, 40]} /><meshBasicMaterial color="#0a0204" /></mesh><Glow position={[-0.2, 0.15, 0.2]} size={3.2} color="#ff3a3a" opacity={0.35} />
        <Pipe cracks={cr} x0={-2.6} x1={1.6} />
        {cr.map((x, i) => <CoinFall key={i} t={t} x={x} y0={1.4} floor={0.05} seed={i * 7 + 3} n={18} />)}
        <You pose={breathe(posesAt(t, [[0, POSES.stand], [W.trillions - 0.2, POSES.handsHead]]), t)} pos={[0.75, 0, 0.5]} rot={[0, -0.4, 0]} /></group>;
    }
    case 'C3': { // it flows into hospitals, schools and clean water
      const kH = prog(t, W.hospitals - 0.1, W.hospitals + 0.5), kS = prog(t, W.schools - 0.1, W.schools + 0.5), kW = prog(t, W.water - 0.1, W.water + 0.5), src: V3 = [0, 1.7, 0.2];
      return <group><Floor /><Pipe y={1.7} x0={-0.8} x1={0.8} cracks={[]} sealed={1} /><Glow position={[0, 1.7, 0.2]} size={1.2} color="#ffd27a" opacity={0.6} />
        <Hospital pos={[-1.15, 0, -1.4]} k={kH} /><School pos={[0, 0, -1.4]} k={kS} /><WaterTower pos={[1.15, 0, -1.4]} k={kW} t={t} />
        <CoinFlow t={t} from={src} to={[-1.15, 0.8, -1.3]} start={W.hospitals - 0.3} /><CoinFlow t={t} from={src} to={[0, 0.7, -1.3]} start={W.schools - 0.3} /><CoinFlow t={t} from={src} to={[1.15, 1.15, -1.3]} start={W.water - 0.3} />
        <You pose={breathe(posesAt(t, [[0, POSES.stand], [W.hospitals, POSES.power]]), t)} pos={[0.0, 0, 1.6]} /></group>;
    }
    case 'D1': { // month one: the street lights up as trust returns
      const lit = 14 * easeOut(prog(t, W.month, W.trust + 1.3)), wA = (lt * 0.5) % 4 - 2;
      return <group><Floor r={10} /><Street litCount={lit} />
        <You pose={breathe(POSES.stand, t)} pos={[-0.5, 0, 0.9]} look={{ headGlow: 0.15 * clamp(lit / 14), headGlowColor: '#ffd27a' }} />
        <Other pose={walkPose(t * 6)} pos={[wA * 1.2 + 1.4, 0, 0.3]} yaw={Math.PI / 2} hood={HOODS[1]} /></group>;
    }
    case 'D2': { // trust in government: everyone waits for the signal and crosses together
      const green = t >= W.following ? 1 : 0, go = easeInOut(prog(t, W.following + 0.3, W.rules + 0.2));
      const xs = [1.0, 1.55, 2.1], hood = [HOODS[0], HOODS[1], HOODS[2]];
      return <group><Floor r={10} /><Street litCount={14} /><Signal pos={[0.1, 0, 0.8]} green={green} />
        {[0, 1, 2].map((i) => { const x = xs[i] - go * 3.6, walking = go > 0 && go < 1, pose = walking ? walkPose(t * 7 + i) : breathe(POSES.stand, t + i);
          return i === 0 ? <You key={i} pose={pose} pos={[x, 0, 0.3]} rot={[0, -Math.PI / 2, 0]} /> : <Other key={i} pose={pose} pos={[x, 0, 0.3]} yaw={-Math.PI / 2} hood={hood[i]} />; })}</group>;
    }
    case 'D3': { // cooperating in a crisis: a box is passed hand to hand
      const xs = [-1.2, -0.4, 0.4, 1.2], travel = clamp((t - (W.cooperating + 0.2)) / 1.5), seg = travel * 3, si = Math.min(2, Math.floor(seg)), f = seg - si;
      const boxX = lerp(xs[si] + 0.25, xs[si + 1] - 0.25, easeInOut(f)), boxY = 1.1 + 0.08 * Math.sin(Math.PI * f);
      return <group><Floor r={10} /><Street litCount={14} />
        {xs.map((x, i) => i === 3 ? <You key={i} pose={HOLD} pos={[x, 0, 0.4]} look={{ headGlow: 0.2, headGlowColor: '#ffd27a' }} /> : <Other key={i} pose={HOLD} pos={[x, 0, 0.4]} yaw={0} hood={HOODS[i + 1 > 3 ? 1 : i + 1]} />)}
        <Box pos={[boxX, boxY, 0.62]} /><Glow position={[boxX, 1.2, 0.6]} size={1.2} color="#ffd27a" opacity={0.35} /></group>;
    }
    case 'E1': case 'E2': case 'E3': { // the big problems around a world table
      const arrive = easeInOut(prog(t, SCENES.E3[0] + 0.1, W.alone + 0.6)), showUp = prog(t, W.shows, W.table + 0.3);
      const th = [{ kind: 'storm' as const, at: W.climate, a: 0.2 }, { kind: 'virus' as const, at: W.pandemics, a: 2.3 }, { kind: 'warning' as const, at: W.nuclear, a: 4.3 }];
      const n = 7, youSlot = 5, RR = 1.6;
      return <group><Floor /><Table warm={warm} radius={0.95} /><GlobeHolo t={t} pos={[0, 1.5, 0]} />
        {th.map((x, i) => { const s = (t < x.at ? 0 : easeOutBack(prog(t, x.at, x.at + 0.45))) * (1 - 0.8 * showUp), a = x.a + t * 0.8; return <Threat key={i} kind={x.kind} pos={[Math.sin(a) * 0.95, 1.55 + 0.1 * Math.sin(t * 2 + i), Math.cos(a) * 0.95]} scale={s} />; })}
        {scene === 'E3' && Array.from({ length: n }, (_, i) => { if (i === youSlot) return null; const r = ringPos(i, n, lerp(4.2, RR, arrive), 0.45), walking = arrive > 0 && arrive < 1;
          return <Leader key={i} i={i} pos={r.pos} yaw={r.yaw} pose={walking ? walkPose(t * 6 + i) : breathe(POSES.stand, t + i)} glow={showUp * 0.45} glowColor="#ffd27a" />; })}
        {(() => { const r = ringPos(youSlot, n, RR, 0.45); return <You pose={breathe(scene === 'E1' ? POSES.lookUp : POSES.stand, t)} pos={r.pos} rot={[0, r.yaw, 0]} look={{ headGlow: showUp * 0.4, headGlowColor: '#ffd27a' }} />; })()}</group>;
    }
    case 'F1': case 'F2': case 'F3': { // honest leaders would still argue
      const n = 6, argue = scene === 'F1' ? prog(t, W.argue - 0.2, W.argue + 0.4) : 1, inRing = scene !== 'F1';
      const look = scene === 'F2' ? (t < W.freedom ? -0.8 : t < W.who ? 0.8 : 0) : scene === 'F3' ? 0.15 * Math.sin(t * 2) : 0;
      return <group><Floor />{scene === 'F1' && <><Table warm={1} radius={0.95} /><GlobeHolo t={t} pos={[0, 1.5, 0]} scale={1 - 0.4 * argue} /></>}
        {Array.from({ length: n }, (_, i) => { const r = ringPos(i, n, inRing ? 1.9 : 1.7, 0.3), pose = scene === 'F3' ? (i % 2 ? POSES.shrug : POSES.point) : argue > 0.5 ? POSES.point : breathe(POSES.stand, t + i);
          return <Leader key={i} i={i} pos={r.pos} yaw={r.yaw} pose={pose} glow={0.15 + 0.3 * argue} glowColor={GLOWS[i]} />; })}
        {Array.from({ length: n }, (_, i) => { const r = ringPos(i, n, inRing ? 1.9 : 1.7, 0.3); return <Glow key={'g' + i} position={[r.pos[0] * 0.6, 1.3, r.pos[2] * 0.6]} size={1.0 * argue} color={GLOWS[i]} opacity={0.14 * argue} />; })}
        {argue > 0.05 && [0, 1, 2].map((i) => { const a = ringPos(i, n, 1.9, 0.3), b = ringPos(i + 3, n, 1.9, 0.3), s = 0.5 + 0.35 * Math.sin(t * 3 + i * 2), p = new THREE.Vector3(...a.pos).lerp(new THREE.Vector3(...b.pos), s);
          return <group key={i}><mesh position={[(a.pos[0] + b.pos[0]) / 2, 1.2, (a.pos[2] + b.pos[2]) / 2]} rotation={[0, Math.atan2(b.pos[0] - a.pos[0], b.pos[2] - a.pos[2]), Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 3.5, 6]} /><meshBasicMaterial color={GLOWS[i * 2]} transparent opacity={0.45 * argue} /></mesh><Glow position={[p.x, 1.2, p.z]} size={0.7} color={GLOWS[i * 2]} opacity={0.9 * argue} /></group>; })}
        {scene === 'F1' ? (() => { const r = ringPos(5, 7, 1.6, 0.45); return <You pose={breathe(POSES.stand, t)} pos={r.pos} rot={[0, r.yaw, 0]} />; })()
          : <You pose={breathe(scene === 'F3' ? POSES.shrug : POSES.think, t)} pos={[0, 0, 0]} rot={[0, look, 0]} />}</group>;
    }
    case 'G1': { // not perfect leaders: even a good one slips
      const slip = easeInOut(prog(t, W.perfect, W.perfect + 0.5)), wob = Math.sin(t * 18) * 0.02 * (1 - slip);
      return <group><Floor />
        <mesh position={[0.6, 0.06, 0]}><cylinderGeometry args={[0.8, 0.8, 0.12, 40]} /><meshStandardMaterial color="#cdd6e6" emissive="#5a7aa8" emissiveIntensity={0.3} /></mesh><Glow position={[0.6, 0.2, 0]} size={2.6} color="#9fd0ff" opacity={0.3} />
        <Leader i={0} pos={[0.6, 0.12, 0]} yaw={0} pose={mixPose(POSES.power, POSES.kneel, slip)} glow={0.2} glowColor="#ffe9a8" scale={1} />
        <You pose={breathe(POSES.shrug, t)} pos={[-0.7, 0, 0.8]} rot={[0, 0.5 + wob, 0]} /></group>;
    }
    case 'G2': case 'G3': { // strong systems: courts, a free press, open records hold the platform level
      const ks = [prog(t, W.courts, W.courts + 0.9), prog(t, W.free, W.free + 0.9), prog(t, W.open, W.open + 0.9)], slabK = easeOut(prog(t, W.records + 0.3, W.records + 1.2)), slabY = lerp(3.6, 2.1, slabK);
      const stumble = scene === 'G3' ? (t < W.people2 - 0.2 ? 0 : Math.sin(Math.PI * prog(t, W.people2 - 0.2, W.fail + 0.7))) : 0;
      return <group><Floor />
        {[-1.1, 0, 1.1].map((x, i) => <Pillar key={i} x={x} k={ks[i]} kind={(['scales', 'news', 'book'] as const)[i]} />)}
        {slabK > 0 && <group><mesh position={[0, slabY, 0]}><boxGeometry args={[3.0, 0.12, 1.1]} /><meshStandardMaterial color="#e6ecf6" emissive="#6a8ac0" emissiveIntensity={0.4} /></mesh><Glow position={[0, slabY + 0.05, 0.3]} size={3.4} color="#9fd0ff" opacity={0.3 * slabK} />
          {slabK > 0.8 && <>
            <Leader i={1} pos={[-0.9, slabY + 0.06, 0]} yaw={0.2} pose={breathe(POSES.stand, t)} />
            <Leader i={3} pos={[0.9, slabY + 0.06, 0]} yaw={-0.2} pose={mixPose(POSES.stand, POSES.kneel, stumble)} glow={stumble * 0.6} glowColor="#ff6a6a" />
            <You pose={breathe(POSES.stand, t)} pos={[0, slabY + 0.06, 0.1]} look={{ headGlow: 0.2, headGlowColor: '#9fd0ff' }} /></>}</group>}
        {slabK <= 0.8 && <You pose={breathe(POSES.lookUp, t)} pos={[0, 0, 1.6]} />}</group>;
    }
    case 'H': { // sunset, a wave goodbye
      const w = POSES.wave, pose: Pose = { ...w, arms: [w.arms[0], { ...w.arms[1], er: w.arms[1].er + 0.35 * Math.sin(t * 8) }] };
      return <group><Floor /><Glow position={[0, 1.4, -4]} size={11} color="#ff8a3a" opacity={0.7} /><Glow position={[0, 1.2, -3]} size={5} color="#ffd27a" opacity={0.8} />
        <You pose={mixPose(POSES.stand, breathe(pose, t), easeOut(prog(lt, 0.15, 0.55)))} look={{ headGlow: 0.25, headGlowColor: '#ffb070' }} /></group>;
    }
  }
}
void hash; void warmColor; void Stars; void DEG; void easeOutBack;
