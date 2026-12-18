// props.tsx — world props for the leaders story: round table, leader ring, pipe + coins, buildings, street, globe + threats, pillars.
import React from 'react';
import * as THREE from 'three';
import { Person, POSES, solve, Pose } from '../brain/character';
import { Glow } from '../brain/props3d';
import { hash, lerp, clamp, prog, easeOut } from './timeline';

const SKINS = ['#d9b08c', '#a67852', '#f0cfb0', '#7d5a43', '#c89a77', '#e6bf9f'];
const SUITS = ['#44506a', '#3a3f52', '#503a4a', '#2f4a4a', '#4a4638', '#3a3a3a'];
export const warmColor = (w: number, a = '#8fa6c4', b = '#ffd29a') => new THREE.Color(a).lerp(new THREE.Color(b), w);
type V3 = [number, number, number];

// ---------- leaders ----------
export function Leader({ i, pose = POSES.stand, pos, yaw = 0, glow = 0, glowColor = '#ffffff', scale = 1 }: { i: number; pose?: Pose; pos: V3; yaw?: number; glow?: number; glowColor?: string; scale?: number }) {
  const j = solve(pose, pos, [0, yaw, 0]);
  return <group scale={scale} position={[pos[0] * (1 - scale), 0, pos[2] * (1 - scale)]}><Person j={j} look={{ faceless: true, hoodie: SUITS[i % 6], pants: '#151a26', skin: SKINS[i % 6], hair: '#1a1410', headGlow: glow, headGlowColor: glowColor }} /></group>;
}
export const ringPos = (i: number, n: number, R: number, off = 0): { pos: V3; yaw: number; a: number } => {
  const a = (i / n) * Math.PI * 2 + off; return { pos: [Math.sin(a) * R, 0, Math.cos(a) * R], yaw: a + Math.PI, a };
};

// ---------- round table ----------
export function Table({ warm = 0, radius = 1.05 }: { warm?: number; radius?: number }) {
  const c = warmColor(warm);
  return (
    <group>
      <mesh position={[0, 0.74, 0]}><cylinderGeometry args={[radius, radius, 0.07, 48]} /><meshStandardMaterial color="#47526a" roughness={0.5} metalness={0.2} /></mesh>
      <mesh position={[0, 0.775, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[radius - 0.03, 0.018, 8, 64]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>
      <mesh position={[0, 0.37, 0]}><cylinderGeometry args={[0.12, 0.22, 0.74, 20]} /><meshStandardMaterial color="#1a1e29" /></mesh>
      <Glow position={[0, 0.85, 0]} size={radius * 3.2} color={'#' + c.getHexString()} opacity={0.22} />
    </group>
  );
}
// something that slides across the table and gets pushed back (rejected): returns position along the path
export function slideT(t: number, t0: number, dur = 1.0) {
  const k = prog(t, t0, t0 + dur); return k < 0.5 ? easeOut(k * 2) : 1 - easeOut((k - 0.5) * 2);
}
export function Envelope({ pos }: { pos: V3 }) {
  return <group position={pos}><mesh><boxGeometry args={[0.3, 0.025, 0.2]} /><meshStandardMaterial color="#e9dcc0" /></mesh><mesh position={[0, 0.016, 0]}><boxGeometry args={[0.1, 0.006, 0.07]} /><meshStandardMaterial color="#c0392b" /></mesh></group>;
}
export function Newspaper({ pos }: { pos: V3 }) {
  return <group position={pos}><mesh><boxGeometry args={[0.28, 0.02, 0.34]} /><meshStandardMaterial color="#eeeeee" /></mesh>
    {[-0.11, -0.04, 0.03, 0.1].map((z, i) => <mesh key={i} position={[0, 0.0115, z]}><boxGeometry args={[0.22, 0.003, 0.022]} /><meshBasicMaterial color={i === 0 ? '#c0392b' : '#333'} /></mesh>)}</group>;
}
export function Crown({ pos }: { pos: V3 }) {
  return <group position={pos}><mesh><cylinderGeometry args={[0.1, 0.09, 0.07, 16, 1, true]} /><meshStandardMaterial color="#ffc552" emissive="#a06800" emissiveIntensity={0.6} side={THREE.DoubleSide} /></mesh>
    {Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 0.095, 0.07, Math.sin(a) * 0.095]}><coneGeometry args={[0.025, 0.07, 6]} /><meshStandardMaterial color="#ffc552" emissive="#a06800" emissiveIntensity={0.6} /></mesh>; })}</group>;
}

// ---------- pipe, coins, buildings ----------
export function Pipe({ y = 1.5, x0 = -2.6, x1 = 1.2, r = 0.12, cracks, sealed = 0 }: { y?: number; x0?: number; x1?: number; r?: number; cracks: number[]; sealed?: number }) {
  const len = x1 - x0, cx = (x0 + x1) / 2, ok = new THREE.Color('#ffc552'), bad = new THREE.Color('#ff4a4a');
  return (
    <group>
      <mesh position={[cx, y, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[r, r, len, 24]} /><meshStandardMaterial color="#9aa7b8" metalness={0.6} roughness={0.35} /></mesh>
      {[x0 + 0.1, x1 - 0.1, cx].map((x, i) => <mesh key={i} position={[x, y, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[r * 1.25, r * 1.25, 0.08, 24]} /><meshStandardMaterial color="#6d7889" metalness={0.6} roughness={0.4} /></mesh>)}
      {cracks.map((x, i) => <group key={i} position={[x, y - r, 0.02]}>
        <mesh><boxGeometry args={[0.1, 0.03, 0.05]} /><meshBasicMaterial color={sealed > 0.5 ? '#ffd27a' : '#1a0505'} /></mesh>
        <Glow position={[0, -0.02, 0.08]} size={0.45} color={'#' + bad.clone().lerp(ok, sealed).getHexString()} opacity={0.7} />
      </group>)}
    </group>
  );
}
export function CoinFall({ t, x, y0, floor = 0, from = 0, until = 999, seed = 0, n = 14 }: { t: number; x: number; y0: number; floor?: number; from?: number; until?: number; seed?: number; n?: number }) {
  if (t < from) return null;
  const fade = 1 - prog(t, until - 0.35, until); if (fade <= 0) return null;
  return <group>{Array.from({ length: n }, (_, i) => {
    const ph = (t * 0.9 + i / n + hash(i + seed)) % 1, y = y0 - (y0 - floor) * ph * ph, op = (1 - clamp((ph - 0.82) / 0.18)) * fade;
    return <mesh key={i} position={[x + (hash(i * 3 + seed) - 0.5) * 0.22, y, (hash(i * 5 + seed) - 0.5) * 0.12]} rotation={[t * 6 + i, t * 4, 0]}>
      <cylinderGeometry args={[0.055, 0.055, 0.014, 14]} /><meshStandardMaterial color="#ffc552" emissive="#ffb020" emissiveIntensity={0.7} transparent opacity={op} /></mesh>;
  })}</group>;
}
export function CoinFlow({ t, from, to, start, n = 9, lift = 0.5 }: { t: number; from: V3; to: V3; start: number; n?: number; lift?: number }) {
  if (t < start) return null;
  const a = prog(t, start, start + 0.3);
  return <group>{Array.from({ length: n }, (_, k) => {
    const f = ((t - start) * 0.8 + k / n) % 1, p = new THREE.Vector3(...from).lerp(new THREE.Vector3(...to), f); p.y += Math.sin(Math.PI * f) * lift;
    return <mesh key={k} position={p} scale={a * (0.6 + 0.4 * Math.sin(Math.PI * f))}><sphereGeometry args={[0.055, 10, 8]} /><meshStandardMaterial color="#ffc552" emissive="#ffb020" emissiveIntensity={0.9} /></mesh>;
  })}</group>;
}
const lit = (k: number) => ({ emissive: '#ffd27a', emissiveIntensity: 1.2 * k });
export function Hospital({ pos, k }: { pos: V3; k: number }) {
  return <group position={pos}>
    <mesh position={[0, 0.5, 0]}><boxGeometry args={[1.0, 1.0, 0.7]} /><meshStandardMaterial color="#d8e2ee" {...lit(k * 0.25)} /></mesh>
    <mesh position={[0, 0.65, 0.36]}><boxGeometry args={[0.38, 0.1, 0.02]} /><meshBasicMaterial color={k > 0.05 ? '#ff4a4a' : '#5a2a2a'} /></mesh>
    <mesh position={[0, 0.65, 0.36]}><boxGeometry args={[0.1, 0.38, 0.02]} /><meshBasicMaterial color={k > 0.05 ? '#ff4a4a' : '#5a2a2a'} /></mesh>
    {[-0.3, 0.3].map((x, i) => <mesh key={i} position={[x, 0.25, 0.36]}><boxGeometry args={[0.2, 0.2, 0.02]} /><meshBasicMaterial color={k > 0.05 ? '#ffe9a8' : '#2a3040'} /></mesh>)}
    <Glow position={[0, 0.6, 0.5]} size={2.2 * k + 0.001} color="#ffd27a" opacity={0.55 * k} /></group>;
}
export function School({ pos, k }: { pos: V3; k: number }) {
  return <group position={pos}>
    <mesh position={[0, 0.4, 0]}><boxGeometry args={[1.1, 0.8, 0.6]} /><meshStandardMaterial color="#c9a46a" {...lit(k * 0.2)} /></mesh>
    <mesh position={[0, 1.0, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.85, 0.45, 4]} /><meshStandardMaterial color="#a8323a" /></mesh>
    <mesh position={[0.55, 1.2, 0.1]}><cylinderGeometry args={[0.012, 0.012, 0.7]} /><meshStandardMaterial color="#ddd" /></mesh>
    <mesh position={[0.67, 1.45, 0.1]}><boxGeometry args={[0.22, 0.13, 0.01]} /><meshBasicMaterial color={k > 0.05 ? '#ffc552' : '#4a4030'} /></mesh>
    {[-0.3, 0, 0.3].map((x, i) => <mesh key={i} position={[x, 0.45, 0.31]}><boxGeometry args={[0.16, 0.22, 0.02]} /><meshBasicMaterial color={k > 0.05 ? '#ffe9a8' : '#2a3040'} /></mesh>)}
    <Glow position={[0, 0.6, 0.5]} size={2.2 * k + 0.001} color="#ffd27a" opacity={0.5 * k} /></group>;
}
export function WaterTower({ pos, k, t }: { pos: V3; k: number; t: number }) {
  return <group position={pos}>
    {[[-0.28, -0.2], [0.28, -0.2], [-0.28, 0.2], [0.28, 0.2]].map(([x, z], i) => <mesh key={i} position={[x, 0.45, z]}><cylinderGeometry args={[0.025, 0.025, 0.9]} /><meshStandardMaterial color="#8a97a8" /></mesh>)}
    <mesh position={[0, 1.15, 0]}><cylinderGeometry args={[0.42, 0.42, 0.55, 24]} /><meshStandardMaterial color="#5fa8d8" emissive="#3a9ae0" emissiveIntensity={k * 0.9} /></mesh>
    <mesh position={[0, 1.55, 0]}><coneGeometry args={[0.46, 0.25, 24]} /><meshStandardMaterial color="#47607a" /></mesh>
    {k > 0.05 && Array.from({ length: 6 }, (_, i) => { const ph = (t * 1.3 + i / 6) % 1; return <mesh key={i} position={[0.45, 1.0 - ph * 0.9, 0]}><sphereGeometry args={[0.03, 8, 6]} /><meshBasicMaterial color="#9fe0ff" transparent opacity={1 - ph} /></mesh>; })}
    <Glow position={[0, 1.15, 0.4]} size={2.0 * k + 0.001} color="#7fd0ff" opacity={0.5 * k} /></group>;
}

// ---------- street ----------
export function Street({ litCount, z = -2.2 }: { litCount: number; z?: number }) {
  const H = [1.5, 1.2, 1.8, 1.3, 1.6, 1.25, 1.55];
  return (
    <group>
      <mesh position={[0, 0.005, 0.2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[14, 2.4]} /><meshStandardMaterial color="#1b2030" roughness={0.95} /></mesh>
      {[-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].map((x, i) => <group key={i} position={[x, 0, z]}>
        <mesh position={[0, H[i] / 2, 0]}><boxGeometry args={[0.95, H[i], 0.8]} /><meshStandardMaterial color={['#34405a', '#4a3a4e', '#3a4f55', '#55483a'][i % 4]} /></mesh>
        {[-0.22, 0.22].map((dx, w) => { const idx = i * 2 + w, k = clamp(litCount - idx);
          return <group key={w}><mesh position={[dx, H[i] * 0.6, 0.41]}><planeGeometry args={[0.24, 0.32]} /><meshBasicMaterial color={k > 0.05 ? '#ffd27a' : '#161b28'} /></mesh>
            {k > 0.05 && <Glow position={[dx, H[i] * 0.6, 0.6]} size={0.9 * k} color="#ffc060" opacity={0.7 * k} />}</group>; })}
      </group>)}
      {[-3, -0.6, 1.8].map((x, i) => <group key={i} position={[x, 0, -1.1]}><mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.018, 0.018, 1.4]} /><meshStandardMaterial color="#2a303c" /></mesh>
        <mesh position={[0, 1.42, 0]}><sphereGeometry args={[0.07, 12, 10]} /><meshBasicMaterial color="#ffe9a8" /></mesh><Glow position={[0, 1.4, 0.05]} size={1.4} color="#ffd27a" opacity={0.45} /></group>)}
    </group>
  );
}
export function Signal({ pos, green }: { pos: V3; green: number }) {
  return <group position={pos}><mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.03, 0.03, 1.4]} /><meshStandardMaterial color="#2a303c" /></mesh>
    <mesh position={[0, 1.5, 0]}><boxGeometry args={[0.2, 0.46, 0.14]} /><meshStandardMaterial color="#12151d" /></mesh>
    <mesh position={[0, 1.6, 0.075]}><sphereGeometry args={[0.065, 12, 10]} /><meshBasicMaterial color={green > 0.5 ? '#3a1010' : '#ff4a4a'} /></mesh>
    <mesh position={[0, 1.4, 0.075]}><sphereGeometry args={[0.065, 12, 10]} /><meshBasicMaterial color={green > 0.5 ? '#5dff8a' : '#103a1a'} /></mesh>
    <Glow position={[0, green > 0.5 ? 1.4 : 1.6, 0.2]} size={0.9} color={green > 0.5 ? '#5dff8a' : '#ff4a4a'} opacity={0.8} /></group>;
}
export function Box({ pos, scale = 1 }: { pos: V3; scale?: number }) {
  return <group position={pos} scale={scale}><mesh><boxGeometry args={[0.26, 0.2, 0.2]} /><meshStandardMaterial color="#c9954a" emissive="#ffb050" emissiveIntensity={0.35} /></mesh>
    <mesh position={[0, 0.101, 0]}><boxGeometry args={[0.27, 0.004, 0.05]} /><meshBasicMaterial color="#8a5a24" /></mesh><Glow position={[0, 0.05, 0]} size={0.7} color="#ffc060" opacity={0.4} /></group>;
}

// ---------- globe + threats ----------
export function GlobeHolo({ t, pos, r = 0.45, scale = 1 }: { t: number; pos: V3; r?: number; scale?: number }) {
  return <group position={pos} scale={scale}>
    <mesh rotation={[0, t * 0.5, 0.3]}><icosahedronGeometry args={[r, 2]} /><meshBasicMaterial color="#7fe8ff" wireframe transparent opacity={0.65} /></mesh>
    <mesh><sphereGeometry args={[r * 0.97, 24, 16]} /><meshBasicMaterial color="#0b2a4a" transparent opacity={0.7} /></mesh>
    <Glow position={[0, 0, 0]} size={r * 4.2} color="#7fe8ff" opacity={0.35} /></group>;
}
export function Threat({ kind, pos, scale }: { kind: 'storm' | 'virus' | 'warning'; pos: V3; scale: number }) {
  if (scale <= 0.01) return null;
  return (
    <group position={pos} scale={scale}>
      {kind === 'storm' && <>{[[-0.12, 0, 0.13], [0.06, 0.07, 0.17], [0.16, -0.01, 0.12]].map(([x, y, r], i) => <mesh key={i} position={[x, y, 0]}><sphereGeometry args={[r, 14, 10]} /><meshStandardMaterial color="#6c7686" emissive="#2a3240" emissiveIntensity={0.5} /></mesh>)}
        <mesh position={[0.02, -0.2, 0.05]} rotation={[0, 0, -0.5]}><coneGeometry args={[0.04, 0.18, 4]} /><meshBasicMaterial color="#ffe36a" /></mesh><Glow position={[0, 0, 0.1]} size={0.9} color="#9fb0d0" opacity={0.3} /></>}
      {kind === 'virus' && <><mesh><sphereGeometry args={[0.15, 16, 12]} /><meshStandardMaterial color="#c94a5a" emissive="#802030" emissiveIntensity={0.7} /></mesh>
        {Array.from({ length: 12 }, (_, i) => { const u = (i + 0.5) / 12, a = i * 2.4, y = 1 - 2 * u, rr = Math.sqrt(1 - y * y), d = new THREE.Vector3(Math.cos(a) * rr, y, Math.sin(a) * rr), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
          return <mesh key={i} position={d.clone().multiplyScalar(0.18)} quaternion={q}><cylinderGeometry args={[0.012, 0.012, 0.09, 6]} /><meshStandardMaterial color="#ff8a9a" /></mesh>; })}
        <Glow position={[0, 0, 0.05]} size={0.9} color="#ff6a7a" opacity={0.35} /></>}
      {kind === 'warning' && <><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.22, 0.22, 0.05, 3]} /><meshStandardMaterial color="#ffc552" emissive="#a06800" emissiveIntensity={0.8} /></mesh>
        <mesh position={[0, 0.02, 0.03]}><boxGeometry args={[0.03, 0.11, 0.01]} /><meshBasicMaterial color="#1a1208" /></mesh><mesh position={[0, -0.08, 0.03]}><boxGeometry args={[0.035, 0.035, 0.01]} /><meshBasicMaterial color="#1a1208" /></mesh>
        <Glow position={[0, 0, 0.1]} size={0.9} color="#ffc552" opacity={0.35} /></>}
    </group>
  );
}

// ---------- pillars: courts, free press, open records ----------
export function Pillar({ x, k, kind }: { x: number; k: number; kind: 'scales' | 'news' | 'book' }) {
  if (k <= 0.01) return null;
  const h = 1.7 * easeOut(k), top = h + 0.02, ic = clamp((k - 0.6) / 0.4);
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.2, 0.22, h, 24]} /><meshStandardMaterial color="#cdd6e6" emissive="#5a7aa8" emissiveIntensity={0.35} roughness={0.5} /></mesh>
      <mesh position={[0, h + 0.03, 0]}><boxGeometry args={[0.56, 0.06, 0.56]} /><meshStandardMaterial color="#e6ecf6" emissive="#7a9ad0" emissiveIntensity={0.3} /></mesh>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.6, 0.06, 0.6]} /><meshStandardMaterial color="#e6ecf6" /></mesh>
      <Glow position={[0, h * 0.6, 0.3]} size={1.6} color="#9fd0ff" opacity={0.3 * k} />
      <group position={[0, top + 0.28, 0]} scale={ic}>
        {kind === 'scales' && <><mesh><boxGeometry args={[0.5, 0.025, 0.025]} /><meshStandardMaterial color="#ffc552" emissive="#a06800" emissiveIntensity={0.7} /></mesh><mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.015, 0.015, 0.24]} /><meshStandardMaterial color="#ffc552" /></mesh>
          {[-0.23, 0.23].map((dx, i) => <mesh key={i} position={[dx, -0.14, 0]}><cylinderGeometry args={[0.1, 0.07, 0.03, 16]} /><meshStandardMaterial color="#ffc552" emissive="#a06800" emissiveIntensity={0.7} /></mesh>)}</>}
        {kind === 'news' && <><mesh><boxGeometry args={[0.4, 0.3, 0.025]} /><meshStandardMaterial color="#f2f2f2" emissive="#8a8a8a" emissiveIntensity={0.3} /></mesh>
          {[0.09, 0.03, -0.03, -0.09].map((y, i) => <mesh key={i} position={[0, y, 0.015]}><boxGeometry args={[0.32, 0.025, 0.004]} /><meshBasicMaterial color={i === 0 ? '#c0392b' : '#333'} /></mesh>)}</>}
        {kind === 'book' && <>{[-1, 1].map((s, i) => <mesh key={i} position={[s * 0.115, 0, 0]} rotation={[0, 0, -s * 0.22]}><boxGeometry args={[0.23, 0.02, 0.3]} /><meshStandardMaterial color="#f4ecd8" emissive="#b09a5a" emissiveIntensity={0.4} /></mesh>)}<Glow position={[0, 0.05, 0.1]} size={0.7} color="#ffe9a8" opacity={0.5} /></>}
      </group>
    </group>
  );
}
