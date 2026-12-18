// character.tsx — a stylised 3D person built from capsules, posed by forward kinematics (deterministic, no animation clips).
import React from 'react';
import * as THREE from 'three';
import { lerp, hash } from './timeline';
import { sprite } from './geometry';

type Arm = { p: number; r: number; ep: number; er: number };   // shoulder pitch (forward), roll (out), elbow pitch, elbow roll
type Leg = { p: number; k: number };                            // hip pitch (forward), knee bend
export type Pose = { lean: number; head: number; hipY: number; arms: [Arm, Arm]; legs: [Leg, Leg] };   // [left, right]

const A = (p: number, r: number, ep: number, er: number): Arm => ({ p, r, ep, er });
export const POSES: Record<string, Pose> = {
  stand: { lean: 0, head: 0, hipY: 0.95, arms: [A(0.05, 0.14, 0.15, 0), A(0.05, 0.14, 0.15, 0)], legs: [{ p: 0, k: 0 }, { p: 0, k: 0 }] },
  lookUp: { lean: -0.08, head: -0.5, hipY: 0.95, arms: [A(0.1, 0.2, 0.2, 0), A(0.1, 0.2, 0.2, 0)], legs: [{ p: 0, k: 0 }, { p: 0, k: 0 }] },
  power: { lean: -0.05, head: -0.15, hipY: 0.95, arms: [A(0.3, 1.0, 0.2, 0.2), A(0.3, 1.0, 0.2, 0.2)], legs: [{ p: 0.15, k: 0 }, { p: -0.15, k: 0 }] },
  shrug: { lean: 0, head: 0.1, hipY: 0.95, arms: [A(0.5, 0.5, 1.4, 0), A(0.5, 0.5, 1.4, 0)], legs: [{ p: 0, k: 0 }, { p: 0, k: 0 }] },
  point: { lean: 0, head: 0, hipY: 0.95, arms: [A(0.05, 0.14, 0.15, 0), A(1.35, 0.25, 0.05, 0)], legs: [{ p: 0, k: 0 }, { p: 0, k: 0 }] },
  sitType: { lean: 0.12, head: 0.25, hipY: 0.5, arms: [A(0.75, 0.12, 0.9, 0), A(0.75, 0.12, 0.9, 0)], legs: [{ p: 1.5, k: 1.5 }, { p: 1.5, k: 1.5 }] },
  lie: { lean: 0, head: 0, hipY: 0.95, arms: [A(0.1, 0.15, 0.3, 0), A(0.1, 0.15, 0.3, 0)], legs: [{ p: 0.05, k: 0.1 }, { p: 0, k: 0 }] },
  think: { lean: 0.03, head: 0.1, hipY: 0.95, arms: [A(0.35, 0.15, 1.0, 0), A(0.9, 0.12, 1.95, 0)], legs: [{ p: 0, k: 0 }, { p: 0, k: 0 }] },
  stiff: { lean: -0.05, head: -0.2, hipY: 0.95, arms: [A(0.15, 0.5, 0.1, 0), A(0.15, 0.5, 0.1, 0)], legs: [{ p: 0.08, k: 0 }, { p: -0.08, k: 0 }] },
  kneel: { lean: 0.35, head: 0.5, hipY: 0.52, arms: [A(0.45, 0.2, 0.6, 0), A(0.45, 0.2, 0.6, 0)], legs: [{ p: 0.1, k: 1.65 }, { p: 0.1, k: 1.65 }] },
  handsHead: { lean: 0.15, head: 0.35, hipY: 0.92, arms: [A(0.3, 1.35, 0, 1.9), A(0.3, 1.35, 0, 1.9)], legs: [{ p: 0.1, k: 0.1 }, { p: -0.1, k: 0.1 }] },
  ready: { lean: 0.15, head: 0, hipY: 0.86, arms: [A(0.6, 0.25, 0.7, 0), A(0.6, 0.25, 0.7, 0)], legs: [{ p: 0.35, k: 0.55 }, { p: 0.05, k: 0.3 }] },
  catch: { lean: 0.05, head: 0, hipY: 0.9, arms: [A(0.5, 0.2, 0.5, 0), A(1.4, 0.15, 0.1, 0)], legs: [{ p: 0.3, k: 0.3 }, { p: -0.1, k: 0.15 }] },
  wave: { lean: 0, head: -0.05, hipY: 0.95, arms: [A(0.05, 0.14, 0.15, 0), A(0.1, 1.25, 0, 1.3)], legs: [{ p: 0, k: 0 }, { p: 0, k: 0 }] },
};
export function walkPose(phase: number): Pose {
  const s = Math.sin(phase), c = Math.cos(phase);
  return { lean: 0.06, head: 0.05, hipY: 0.93 + 0.02 * Math.abs(c), arms: [A(-0.5 * s, 0.12, 0.35, 0), A(0.5 * s, 0.12, 0.35, 0)], legs: [{ p: 0.45 * s, k: Math.max(0, -c) * 0.7 + 0.1 }, { p: -0.45 * s, k: Math.max(0, c) * 0.7 + 0.1 }] };
}
const mixArm = (a: Arm, b: Arm, k: number): Arm => A(lerp(a.p, b.p, k), lerp(a.r, b.r, k), lerp(a.ep, b.ep, k), lerp(a.er, b.er, k));
export function mixPose(a: Pose, b: Pose, k: number): Pose {
  return { lean: lerp(a.lean, b.lean, k), head: lerp(a.head, b.head, k), hipY: lerp(a.hipY, b.hipY, k), arms: [mixArm(a.arms[0], b.arms[0], k), mixArm(a.arms[1], b.arms[1], k)],
    legs: [{ p: lerp(a.legs[0].p, b.legs[0].p, k), k: lerp(a.legs[0].k, b.legs[0].k, k) }, { p: lerp(a.legs[1].p, b.legs[1].p, k), k: lerp(a.legs[1].k, b.legs[1].k, k) }] };
}
// keyframed poses: [[time, pose], ...] blended over 0.3 s
export function posesAt(t: number, keys: [number, Pose][], blend = 0.3): Pose {
  let p = keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [kt, kp] = keys[i]; if (t >= kt) { const k = Math.min(1, (t - kt) / blend); p = mixPose(p, kp, k * k * (3 - 2 * k)); } }
  return p;
}
export function breathe(p: Pose, t: number, amt = 1): Pose { return { ...p, lean: p.lean + 0.015 * amt * Math.sin(t * 2.2), head: p.head + 0.02 * amt * Math.sin(t * 1.3) }; }
export function jitter(p: Pose, t: number, amt: number): Pose {
  const f = Math.floor(t * 30), n = (i: number) => (hash(f * 13.1 + i) - 0.5) * 2 * amt;
  return { ...p, lean: p.lean + n(1) * 0.3, head: p.head + n(2) * 0.6, arms: [A(p.arms[0].p + n(3), p.arms[0].r + n(4), p.arms[0].ep + n(5), p.arms[0].er), A(p.arms[1].p + n(6), p.arms[1].r + n(7), p.arms[1].ep + n(8), p.arms[1].er)] , legs: p.legs };
}

// ---------- forward kinematics ----------
const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
const down = (pitch: number, roll: number, side: number) => new THREE.Vector3(0, -1, 0).applyAxisAngle(Z, roll * side).applyAxisAngle(X, -pitch);
export type Joints = Record<'pelvis' | 'chest' | 'head' | 'lSh' | 'rSh' | 'lEl' | 'rEl' | 'lHand' | 'rHand' | 'lHip' | 'rHip' | 'lKnee' | 'rKnee' | 'lFoot' | 'rFoot', THREE.Vector3> & { q: THREE.Quaternion };
export function solve(p: Pose, pos: [number, number, number] = [0, 0, 0], rot: [number, number, number] = [0, 0, 0]): Joints {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2], 'YXZ'));
  const W = (v: THREE.Vector3) => v.clone().applyQuaternion(q).add(new THREE.Vector3(...pos));
  const pelvis = new THREE.Vector3(0, p.hipY, 0), up = new THREE.Vector3(0, 1, 0).applyAxisAngle(X, p.lean);
  const chest = pelvis.clone().addScaledVector(up, 0.5), headDir = new THREE.Vector3(0, 1, 0).applyAxisAngle(X, p.lean + p.head);
  const head = chest.clone().addScaledVector(up, 0.08).addScaledVector(headDir, 0.17);
  const sh = (side: number) => chest.clone().add(new THREE.Vector3(0.21 * side, -0.04, 0));
  const arm = (side: number, a: Arm) => { const s = sh(side), el = s.clone().addScaledVector(down(a.p, a.r, side), 0.3); return [s, el, el.clone().addScaledVector(down(a.p + a.ep, a.r + a.er, side), 0.28)]; };
  const leg = (side: number, l: Leg) => { const h = pelvis.clone().add(new THREE.Vector3(0.1 * side, 0, 0)), kn = h.clone().addScaledVector(down(l.p, 0.03, side), 0.45); return [h, kn, kn.clone().addScaledVector(down(l.p - l.k, 0.03, side), 0.45)]; };
  const [lSh, lEl, lHand] = arm(-1, p.arms[0]), [rSh, rEl, rHand] = arm(1, p.arms[1]);
  const [lHip, lKnee, lFoot] = leg(-1, p.legs[0]), [rHip, rKnee, rFoot] = leg(1, p.legs[1]);
  const J = { pelvis, chest, head, lSh, rSh, lEl, rEl, lHand, rHand, lHip, rHip, lKnee, rKnee, lFoot, rFoot } as Record<string, THREE.Vector3>;
  const out = {} as Joints; for (const k of Object.keys(J)) (out as unknown as Record<string, THREE.Vector3>)[k] = W(J[k]); out.q = q;
  return out;
}

// ---------- rendering ----------
const UP = new THREE.Vector3(0, 1, 0);
function Bone({ a, b, r, color, opacity = 1, sx = 1, sz = 1 }: { a: THREE.Vector3; b: THREE.Vector3; r: number; color: string; opacity?: number; sx?: number; sz?: number }) {
  const d = b.clone().sub(a), len = d.length(), mid = a.clone().add(b).multiplyScalar(0.5), q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
  return (
    <group position={mid} quaternion={q}>
      <mesh scale={[sx, 1, sz]}><capsuleGeometry args={[r, Math.max(0.001, len), 6, 14]} /><meshStandardMaterial color={color} roughness={0.55} metalness={0.05} transparent={opacity < 1} opacity={opacity} depthWrite={opacity >= 1} /></mesh>
    </group>
  );
}
export type Look = { faceless?: boolean; hair?: string; hoodie?: string; pants?: string; skin?: string; headOpacity?: number; bodyOpacity?: number; eyeGlow?: number; eyeColor?: string; headGlow?: number; headGlowColor?: string };
export function Person({ j, look = {}, children }: { j: Joints; look?: Look; children?: React.ReactNode }) {
  const { faceless = false, hair = '#2a1a14', hoodie = '#d64a33', pants = '#1f2b45', skin = '#d9a27c', headOpacity = 1, bodyOpacity = 1, eyeGlow = 0, eyeColor = '#ffd36a', headGlow = 0, headGlowColor = '#7fe8ff' } = look;
  const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(j.q), right = new THREE.Vector3(1, 0, 0).applyQuaternion(j.q), hup = j.head.clone().sub(j.chest).normalize();
  const eye = (s: number) => j.head.clone().addScaledVector(fwd, 0.124).addScaledVector(right, 0.045 * s).addScaledVector(hup, 0.015);
  return (
    <group>
      <Bone a={j.pelvis} b={j.chest} r={0.13} sx={1.35} sz={0.85} color={hoodie} opacity={bodyOpacity} />
      <Bone a={j.chest.clone().addScaledVector(hup, 0.02)} b={j.head.clone().addScaledVector(hup, -0.12)} r={0.045} color={skin} opacity={bodyOpacity} />
      <Bone a={j.lSh} b={j.lEl} r={0.055} color={hoodie} opacity={bodyOpacity} /><Bone a={j.lEl} b={j.lHand} r={0.048} color={hoodie} opacity={bodyOpacity} />
      <Bone a={j.rSh} b={j.rEl} r={0.055} color={hoodie} opacity={bodyOpacity} /><Bone a={j.rEl} b={j.rHand} r={0.048} color={hoodie} opacity={bodyOpacity} />
      <Bone a={j.lHip} b={j.lKnee} r={0.07} color={pants} opacity={bodyOpacity} /><Bone a={j.lKnee} b={j.lFoot} r={0.06} color={pants} opacity={bodyOpacity} />
      <Bone a={j.rHip} b={j.rKnee} r={0.07} color={pants} opacity={bodyOpacity} /><Bone a={j.rKnee} b={j.rFoot} r={0.06} color={pants} opacity={bodyOpacity} />
      {[j.lHand, j.rHand].map((h, i) => <mesh key={i} position={h}><sphereGeometry args={[0.052, 16, 12]} /><meshStandardMaterial color={skin} roughness={0.6} transparent={bodyOpacity < 1} opacity={bodyOpacity} /></mesh>)}
      {[j.lFoot, j.rFoot].map((f, i) => <mesh key={i} position={f.clone().addScaledVector(fwd, 0.06)} quaternion={j.q}><boxGeometry args={[0.11, 0.07, 0.24]} /><meshStandardMaterial color="#121722" roughness={0.7} /></mesh>)}
      <mesh position={j.head}><sphereGeometry args={[0.135, 32, 24]} /><meshStandardMaterial color={skin} roughness={0.5} transparent={headOpacity < 1} opacity={headOpacity} depthWrite={headOpacity >= 1} /></mesh>
      {headOpacity > 0.6 && !faceless && [eye(-1), eye(1)].map((e, i) => <mesh key={i} position={e}><sphereGeometry args={[0.02, 12, 10]} /><meshBasicMaterial color={eyeGlow > 0 ? eyeColor : '#111'} /></mesh>)}
      {headOpacity > 0.6 && <mesh position={j.head.clone().addScaledVector(fwd, -0.012)} quaternion={new THREE.Quaternion().setFromUnitVectors(UP, hup.clone().addScaledVector(fwd, -0.35).normalize())}><sphereGeometry args={[0.148, 24, 16, 0, Math.PI * 2, 0, 1.45]} /><meshStandardMaterial color={hair} roughness={0.85} side={THREE.DoubleSide} /></mesh>}
      {eyeGlow > 0 && [eye(-1), eye(1)].map((e, i) => <mesh key={'g' + i} position={e}><sphereGeometry args={[0.06 * eyeGlow, 12, 10]} /><meshBasicMaterial color={eyeColor} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>)}
      {headGlow > 0 && <sprite position={j.head} scale={[0.55 + 0.6 * headGlow, 0.55 + 0.6 * headGlow, 1]}><spriteMaterial map={sprite()} color={headGlowColor} transparent opacity={0.55 * Math.min(1, headGlow)} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>}
      {children}
    </group>
  );
}
