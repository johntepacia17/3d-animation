// Scene3D.tsx — the 3D world. A person carries every scene; the brain appears as a small hologram or a glow in the head.
// Everything is driven by `t` (from useCurrentFrame) — no clocks, no useFrame.
import { useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { brainData, netData, starData, sprite } from './geometry';
import { Person, POSES, solve, posesAt, breathe, jitter, walkPose, mixPose, Pose } from './character';
import { Floor, Glow, Desk, Chair, Window, Bed, Arch, Ball, Arcs, Chaos, TenSign } from './props3d';
import { SceneId, SCENES, W, local, prog, lerp, clamp, easeInOut, easeOut, hash } from './timeline';

const C = (h: string) => new THREE.Color(h);
const BASE = C('#1e4f78'), CYAN = C('#5fe3ff'), GOLD = C('#ffc552');
const tmp = new THREE.Color();
const REGION_HEX = ['#5fe3ff', '#7cff9b', '#ff7ad9', '#ffb347'];

// ---------- camera ----------
type V3 = [number, number, number];
export function cameraFor(t: number, scene: SceneId): [V3, V3] {
  const lt = local(t, scene), dur = SCENES[scene][1] - SCENES[scene][0], p = easeInOut(prog(lt, 0, dur));
  switch (scene) {
    case 'A': { const th = 0.55 - 0.25 * p; return [[Math.sin(th) * (5.2 - 0.6 * p), 1.7, Math.cos(th) * (5.2 - 0.6 * p)], [0, 1.55, 0]]; }
    case 'B': return [[lerp(1.5, 1.2, p), 1.8, lerp(3.4, 3.0, p)], [-0.25, 1.75, 0]];
    case 'C': return [[lerp(-1.5, -1.2, p), 1.6, lerp(3.4, 3.0, p)], [0.35, 1.45, 0.2]];
    case 'D1': return [[lerp(3.4, 3.0, p), 1.5, lerp(2.6, 2.0, p)], [0, 1.0, 0]];
    case 'D2': return [[lerp(-1.7, -1.4, p), 1.5, lerp(2.9, 2.6, p)], [0, 1.0, 0.1]];
    case 'D3': return [[2.3, 2.1, lerp(1.5, 1.2, p)], [0, 0.6, -0.25]];
    case 'E1': { const k = easeInOut(prog(lt, 0, dur)); return [[lerp(0.25, 0.04, k), 1.66, lerp(2.3, 0.42, k)], [0, 1.63, 0]]; }
    case 'E2': { const z = 3 - 13 * p; return [[0.3 * Math.sin(t * 0.9), 0.2 * Math.cos(t * 0.7), z], [0, 0, z - 6]]; }
    case 'F': return [[0, 1.05, 4.4 - 0.3 * p], [0, 0.98, 0]];
    case 'G': { const fire = t > W.fired ? 1 : 0, s = fire * (0.04 + 0.05 * prog(t, W.genius2, W.seizure + 0.4));
      return [[1.0 + (hash(t * 31) - 0.5) * s, 1.5 + (hash(t * 47) - 0.5) * s, 3.6 - 0.5 * p], [0, lerp(1.2, 0.95, prog(t, W.seizure - 0.4, W.seizure + 0.4)), 0]]; }
    case 'H': return [[0.6 + (hash(t * 13) - 0.5) * 0.03, 1.55, 2.7 - 0.2 * p], [0, 1.35, 0]];
    case 'I': return [[0.45, 1.35, 4.3 - 0.2 * p], [0.5, 1.2, 0]];
    case 'J': return [[1.0, 1.45, 4.5], [0.25, 1.3, 0]];
  }
}
export function CameraRig({ t, scene }: { t: number; scene: SceneId }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const [pos, look] = cameraFor(t, scene);
  camera.position.set(...pos); camera.lookAt(...look); camera.updateProjectionMatrix();
  return null;
}

export function Stars() {
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(starData(), 3)); return g; }, []);
  return <points geometry={geo}><pointsMaterial size={0.18} map={sprite()} color="#9fb8ff" transparent opacity={0.6} depthWrite={false} fog={false} /></points>;
}

// ---------- particle brain (hologram / inside the head) ----------
type BrainMode = 'patch' | 'fill' | 'gold' | 'cyan';
export function Brain3D({ t, mode, frac = 1, glow = 1, scale = 1, position = [0, 0, 0], size = 0.028, spin = 0.4 }: { t: number; mode: BrainMode; frac?: number; glow?: number; scale?: number; position?: V3; size?: number; spin?: number }) {
  const B = brainData();
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(B.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(B.count * 3), 3)); return g; }, [B]);
  const colA = geo.getAttribute('color') as THREE.BufferAttribute, CO = colA.array as Float32Array;
  for (let i = 0; i < B.count; i++) {
    const rnd = B.rand[i], tw = 0.75 + 0.25 * Math.sin(t * 5 + rnd * 40);
    tmp.copy(BASE).multiplyScalar(0.5);
    if (mode === 'patch') { if (B.patch[i]) tmp.copy(GOLD).multiplyScalar(tw); }
    else if (mode === 'fill') { if (B.patch[i] || rnd < frac) tmp.copy(CYAN).multiplyScalar(0.55 + 0.45 * tw); }
    else if (mode === 'gold') tmp.copy(GOLD).multiplyScalar((0.35 + 0.65 * tw) * glow);
    else tmp.copy(CYAN).multiplyScalar((0.45 + 0.4 * tw) * glow);
    CO[i * 3] = tmp.r; CO[i * 3 + 1] = tmp.g; CO[i * 3 + 2] = tmp.b;
  }
  colA.needsUpdate = true;
  return (
    <points geometry={geo} scale={scale} position={position} rotation={[0, t * spin, 0]}>
      <pointsMaterial size={size} map={sprite()} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

// ---------- neuron network (short fly-through, scene E2) ----------
export function Network3D({ t }: { t: number }) {
  const N = netData();
  const { nodeGeo, edgeGeo, pulseGeo } = useMemo(() => {
    const nodeGeo = new THREE.BufferGeometry(); nodeGeo.setAttribute('position', new THREE.BufferAttribute(N.nodes, 3)); nodeGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N.n * 3), 3));
    const ep = new Float32Array(N.m * 6); for (let e = 0; e < N.m; e++) for (let k = 0; k < 2; k++) { const v = N.edges[e * 2 + k]; ep.set([N.nodes[v * 3], N.nodes[v * 3 + 1], N.nodes[v * 3 + 2]], e * 6 + k * 3); }
    const edgeGeo = new THREE.BufferGeometry(); edgeGeo.setAttribute('position', new THREE.BufferAttribute(ep, 3)); edgeGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N.m * 6), 3));
    const pulseGeo = new THREE.BufferGeometry(); pulseGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(300 * 3), 3));
    return { nodeGeo, edgeGeo, pulseGeo };
  }, [N]);
  const NC = (nodeGeo.getAttribute('color') as THREE.BufferAttribute).array as Float32Array, EC = (edgeGeo.getAttribute('color') as THREE.BufferAttribute).array as Float32Array, PP = (pulseGeo.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
  const nodeI = new Float32Array(N.n);
  for (let i = 0; i < N.n; i++) { const I = 0.35 + 0.2 * Math.sin(t * 2 + N.rand[i] * 20); nodeI[i] = I; NC[i * 3] = CYAN.r * I; NC[i * 3 + 1] = CYAN.g * I; NC[i * 3 + 2] = CYAN.b * I; }
  for (let e = 0; e < N.m; e++) { const I = 0.12 * (nodeI[N.edges[e * 2]] + nodeI[N.edges[e * 2 + 1]]); for (let k = 0; k < 2; k++) { EC[e * 6 + k * 3] = CYAN.r * I; EC[e * 6 + k * 3 + 1] = CYAN.g * I; EC[e * 6 + k * 3 + 2] = CYAN.b * I; } }
  for (let q = 0; q < 300; q++) { const e = (q * 37) % N.m, a = N.edges[e * 2], b = N.edges[e * 2 + 1], f = (t * (0.6 + hash(q) * 0.8) + hash(q * 3)) % 1;
    for (let k = 0; k < 3; k++) PP[q * 3 + k] = lerp(N.nodes[a * 3 + k], N.nodes[b * 3 + k], f); }
  (nodeGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true; (edgeGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true; (pulseGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  return (
    <group>
      <lineSegments geometry={edgeGeo}><lineBasicMaterial vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} /></lineSegments>
      <points geometry={nodeGeo}><pointsMaterial size={0.16} map={sprite()} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>
      <points geometry={pulseGeo}><pointsMaterial size={0.14} map={sprite()} color="#ffffff" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>
    </group>
  );
}

// ---------- the world: one function per scene, the person in almost all of them ----------
const CATCH_L: Pose = { ...POSES.catch, arms: [POSES.catch.arms[1], POSES.catch.arms[0]], legs: [POSES.catch.legs[1], POSES.catch.legs[0]] };
export function World({ t, scene, frame }: { t: number; scene: SceneId; frame: number }) {
  const lt = local(t, scene);
  switch (scene) {
    case 'A': {
      const g = easeOut(prog(t, W.genius - 0.15, W.genius + 0.4));
      const j = solve(breathe(posesAt(t, [[0, POSES.stand], [0.7, POSES.lookUp], [W.genius - 0.25, POSES.power]]), t));
      return <group><Floor />{g > 0 && <Glow position={[0, 1.1, -0.3]} size={3.2 * g} color="#ffc552" opacity={0.55 * g} />}
        <Person j={j} look={{ eyeGlow: g, headGlow: 0.8 * g, headGlowColor: '#ffc552' }} />
        <Brain3D t={t} mode="patch" scale={0.55} position={[0, 2.38 + 0.04 * Math.sin(t * 2), 0]} size={0.022} />
        <Glow position={[0, 2.38, 0]} size={1.6} color="#7fe8ff" opacity={0.2} /></group>;
    }
    case 'B': {
      const frac = 0.1 + 0.9 * easeInOut(prog(t, W.already + 0.3, W.almostAll + 1.0));
      const j = solve(breathe(posesAt(t, [[0, POSES.lookUp], [W.already, POSES.point]]), t), [0, 0, 0], [0, 0.45, 0]);
      return <group><Floor /><Person j={j} look={{ headGlow: 0.25 + 0.6 * frac, headGlowColor: '#7fe8ff' }} />
        <Brain3D t={t} mode="fill" frac={frac} scale={0.42} position={[-0.75, 2.2, -0.35]} size={0.018} /><Glow position={[-0.75, 2.2, -0.35]} size={1.1 + 0.6 * frac} color="#7fe8ff" opacity={0.2 + 0.15 * frac} /></group>;
    }
    case 'C': {
      const sh = easeOut(prog(t, W.myth - 0.05, W.myth + 1.1));
      const j = solve(breathe(posesAt(t, [[0, POSES.think], [W.myth - 0.2, POSES.shrug]]), t), [0, 0, 0], [0, 0.35, 0]);
      return <group><Floor /><Person j={j} look={{ eyeGlow: 0 }} /><TenSign position={[0.85, 1.75, 0.55]} shatter={sh} t={t} /></group>;
    }
    case 'D1': {
      const z = lerp(2.6, -2.6, prog(lt, 0.15, 1.9)), pass = Math.max(0, 1 - Math.abs(z) / 0.5);
      const j = solve(walkPose(t * 2 * Math.PI * 0.9));
      return <group><Floor /><Arch z={z} glow={0.6 + pass} /><Person j={j} look={{ headGlow: Math.max(pass, z < 0 ? 0.45 : 0), headGlowColor: pass > 0.3 ? '#ffffff' : '#7fe8ff' }} /></group>;
    }
    case 'D2': {
      const base = POSES.sitType, type = (s: number) => 0.08 * Math.max(0, Math.sin(t * 14 + s));
      const pose: Pose = { ...base, arms: [{ ...base.arms[0], ep: base.arms[0].ep - type(0) }, { ...base.arms[1], ep: base.arms[1].ep - type(1.7) }] };
      const j = solve(breathe(pose, t, 0.5)), ci = Math.floor(lt / 0.7) % 4;
      return <group><Floor /><Window position={[0, 1.6, -1.6]} sunK={prog(lt, 0, SCENES.D2[1] - SCENES.D2[0])} /><Chair /><Desk />
        <Person j={j} look={{ headGlow: 0.55, headGlowColor: REGION_HEX[ci] }} /></group>;
    }
    case 'D3': {
      const j = solve(POSES.lie, [0, 0.58, 0.95], [-Math.PI / 2, 0, 0]), b = 0.45 + 0.25 * Math.sin(t * 2.2);
      return <group><Floor /><Window position={[0, 1.6, -1.7]} night /><Bed /><Person j={j} look={{ headGlow: b, headGlowColor: '#6d86ff' }} />
        <mesh position={[0, 0.66, 0.32]}><boxGeometry args={[1.12, 0.2, 1.55]} /><meshStandardMaterial color="#3d5a9a" roughness={0.9} /></mesh></group>;
    }
    case 'E1': {
      const j = solve(breathe(POSES.stand, t)), k = prog(lt, 0.2, 1.0);
      return <group><Floor /><Person j={j} look={{ headGlow: 0.3 + 0.5 * k, headGlowColor: '#7fe8ff', eyeGlow: 0.35 * k, eyeColor: '#7fe8ff' }} /></group>;
    }
    case 'E2': return <Network3D t={t} />;
    case 'F': {
      const gk = prog(t, W.twenty - 0.2, W.twenty + 0.6), j = solve(breathe(POSES.stand, t));
      return <group><Floor /><Person j={j} look={{ bodyOpacity: 0.55, headOpacity: 0.22 }}>
        <Brain3D t={t} mode="gold" glow={0.5 + 0.5 * gk} scale={0.16} position={[j.head.x, j.head.y - 0.01, j.head.z]} size={0.012} spin={0.6} />
      </Person><Glow position={[j.head.x, j.head.y, j.head.z + 0.05]} size={0.7 + 0.9 * gk} color="#ffc552" opacity={0.25 + 0.45 * gk} /></group>;
    }
    case 'G': {
      const fired = t >= W.fired, amt = fired ? 0.12 + 0.25 * prog(t, W.genius2, W.seizure) : 0;
      let pose = posesAt(t, [[0, POSES.stand], [W.every - 0.1, POSES.think], [W.fired - 0.05, POSES.stiff], [W.seizure - 0.3, POSES.kneel]], 0.25);
      if (fired) pose = jitter(pose, t, amt * (t > W.seizure ? 0.5 : 1)); else pose = breathe(pose, t);
      const j = solve(pose), f = fired ? 0.7 + 0.3 * hash(frame * 1.3) : 0;
      return <group><Floor />{fired && <Glow position={[j.head.x, j.head.y, j.head.z]} size={1.6 + 1.2 * f} color="#ffffff" opacity={0.5 * f} />}
        <Person j={j} look={{ headGlow: fired ? f : 0.2, headGlowColor: '#ffffff', eyeGlow: fired ? 1 : 0, eyeColor: '#ffffff' }} />
        {fired && <Arcs from={j.head} frame={frame} count={9} len={1.1} color="#e8f4ff" intensity={0.9} />}</group>;
    }
    case 'H': {
      const j = solve(jitter(POSES.handsHead, t, 0.06));
      return <group><Floor /><Person j={j} look={{ headGlow: 0.5 + 0.4 * hash(frame), headGlowColor: '#ff5a6e' }} />
        <Chaos frame={frame} center={[0, 1.3, 0]} /><Arcs from={j.head} frame={frame + 999} count={4} len={0.7} color="#ff8a9a" intensity={0.6} /></group>;
    }
    case 'I': {
      const tC = W.when - 0.02, tThrow = tC - 1.05, rot: V3 = [0, Math.PI / 2, 0];
      const pose = posesAt(t, [[0, POSES.ready], [tC - 0.3, CATCH_L]], 0.25), j = solve(breathe(pose, t, 0.6), [0, 0, 0], rot);
      const hand = solve(CATCH_L, [0, 0, 0], rot).lHand, S = new THREE.Vector3(4.2, 2.3, 0.6), k = prog(t, tThrow, tC);
      const ball = t < tThrow ? null : t < tC ? S.clone().lerp(hand, k).add(new THREE.Vector3(0, 1.0 * 4 * k * (1 - k), 0)) : j.lHand.clone().add(new THREE.Vector3(0.06, 0.02, 0.06));
      const chain = [j.head, j.chest, j.lSh, j.lEl, j.lHand], pk = prog(t, tC - 0.55, tC), seg = pk * (chain.length - 1), si = Math.min(chain.length - 2, Math.floor(seg));
      const pulse = chain[si].clone().lerp(chain[si + 1], seg - si), which = Math.max(0, 1 - Math.abs(t - W.which - 0.2) / 0.6);
      return <group><Floor /><Person j={j} look={{ headGlow: Math.max(which, pk > 0 && pk < 1 ? 0.5 : 0, t >= tC ? 0.6 * (1 - prog(t, tC, tC + 1)) : 0), headGlowColor: '#ffc552' }} />
        {pk > 0 && pk < 1 && <Glow position={[pulse.x, pulse.y, pulse.z]} size={0.55} color="#ffc552" opacity={0.95} />}
        {t >= tC && t < tC + 0.6 && <Glow position={[j.lHand.x, j.lHand.y, j.lHand.z]} size={1.2 * (1 - prog(t, tC, tC + 0.6))} color="#ffffff" opacity={0.8} />}
        {ball && <Ball position={[ball.x, ball.y, ball.z]} />}</group>;
    }
    case 'J': {
      const w = POSES.wave, pose: Pose = { ...w, arms: [w.arms[0], { ...w.arms[1], er: w.arms[1].er + 0.35 * Math.sin(t * 8) }] };
      const j = solve(mixPose(POSES.stand, breathe(pose, t), easeOut(prog(lt, 0.2, 0.6))));
      return <group><Floor /><Person j={j} look={{ headGlow: 0.3, headGlowColor: '#7fe8ff' }} />
        <Brain3D t={t} mode="cyan" scale={0.32} position={[0.75, 1.5, 0.25]} size={0.018} /><Glow position={[0.75, 1.5, 0.25]} size={1.1} color="#7fe8ff" opacity={0.25} /></group>;
    }
  }
  return null;
}
// silence unused-import lint for clamp (kept for future tweaks)
void clamp;
