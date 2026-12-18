// props3d.tsx — environment + effects: floor, desk, window, bed, scanner arch, ball, lightning arcs, chaos panels, "10%" particle sign.
import { useMemo } from 'react';
import * as THREE from 'three';
import { sprite } from './geometry';
import { hash, rng, lerp, clamp } from './timeline';

let FLOOR: THREE.Texture | null = null;
function floorTex() {
  if (FLOOR) return FLOOR;
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, '#1d3552'); gr.addColorStop(0.5, '#0c1a2c'); gr.addColorStop(1, '#03060d');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(127,232,255,.08)'; g.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
  FLOOR = new THREE.CanvasTexture(c); return FLOOR;
}
export function Floor({ r = 7 }: { r?: number }) {
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><circleGeometry args={[r, 64]} /><meshStandardMaterial map={floorTex()} roughness={0.9} /></mesh>;
}
export function Glow({ position, size, color, opacity = 1 }: { position: [number, number, number]; size: number; color: string; opacity?: number }) {
  return <sprite position={position} scale={[size, size, 1]}><spriteMaterial map={sprite()} color={color} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>;
}

// desk with laptop (laptop screen faces the person at origin, desk in front at +z)
export function Desk({ screen = 1 }: { screen?: number }) {
  const wood = '#3a2a22';
  return (
    <group position={[0, 0, 0.62]}>
      <mesh position={[0, 0.74, 0]}><boxGeometry args={[1.3, 0.05, 0.6]} /><meshStandardMaterial color={wood} roughness={0.7} /></mesh>
      {[[-0.6, -0.26], [0.6, -0.26], [-0.6, 0.26], [0.6, 0.26]].map(([x, z], i) => <mesh key={i} position={[x, 0.37, z]}><boxGeometry args={[0.05, 0.74, 0.05]} /><meshStandardMaterial color={wood} /></mesh>)}
      <mesh position={[0, 0.775, -0.05]}><boxGeometry args={[0.42, 0.02, 0.28]} /><meshStandardMaterial color="#2b3038" /></mesh>
      <mesh position={[0, 0.9, 0.09]} rotation={[0.25, 0, 0]}><boxGeometry args={[0.42, 0.27, 0.015]} /><meshStandardMaterial color="#111" emissive="#7fe8ff" emissiveIntensity={0.6 * screen} /></mesh>
      <pointLight position={[0, 0.95, -0.05]} intensity={2.5 * screen} distance={1.6} color="#9fefff" />
    </group>
  );
}
export function Chair() {
  return <group position={[0, 0, -0.05]}><mesh position={[0, 0.46, 0]}><boxGeometry args={[0.48, 0.05, 0.46]} /><meshStandardMaterial color="#202734" /></mesh>
    <mesh position={[0, 0.78, -0.22]}><boxGeometry args={[0.48, 0.6, 0.05]} /><meshStandardMaterial color="#202734" /></mesh>
    <mesh position={[0, 0.23, 0]}><cylinderGeometry args={[0.03, 0.03, 0.46]} /><meshStandardMaterial color="#111" /></mesh></group>;
}
// window behind the person; sunK 0..1 moves a sun across (day); night shows a moon
export function Window({ position = [0, 1.6, -1.6] as [number, number, number], night = false, sunK = 0.5 }) {
  const top = night ? '#0b1430' : '#7fb8e8', bot = night ? '#1d2a5a' : '#ffd9a0';
  const tex = useMemo(() => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }, [top, bot]);
  const sx = lerp(-0.6, 0.6, sunK), sy = 0.15 + Math.sin(sunK * Math.PI) * 0.35;
  return (
    <group position={position}>
      <mesh><planeGeometry args={[1.8, 1.3]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      {[[0, 0.67, 1.9, 0.06], [0, -0.67, 1.9, 0.06], [-0.92, 0, 0.06, 1.4], [0.92, 0, 0.06, 1.4], [0, 0, 0.04, 1.3], [0, 0, 1.8, 0.04]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0.01]}><planeGeometry args={[w, h]} /><meshStandardMaterial color="#1a2230" /></mesh>)}
      {night ? <Glow position={[0.45, 0.3, 0.02]} size={0.5} color="#dfe6ff" /> : <Glow position={[sx, sy, 0.02]} size={0.7} color="#fff1c0" />}
      <mesh position={[0, -1.6, 0]}><planeGeometry args={[6, 2]} /><meshStandardMaterial color="#0d1626" /></mesh>
      <mesh position={[0, 1.4, 0]}><planeGeometry args={[6, 1.6]} /><meshStandardMaterial color="#0d1626" /></mesh>
      <mesh position={[-2.5, 0, 0]}><planeGeometry args={[3.2, 1.3]} /><meshStandardMaterial color="#0d1626" /></mesh>
      <mesh position={[2.5, 0, 0]}><planeGeometry args={[3.2, 1.3]} /><meshStandardMaterial color="#0d1626" /></mesh>
    </group>
  );
}
// bed along z; head end at -z
export function Bed() {
  return (
    <group>
      <mesh position={[0, 0.22, 0]}><boxGeometry args={[1.05, 0.44, 2.15]} /><meshStandardMaterial color="#2a3450" /></mesh>
      <mesh position={[0, 0.47, 0.25]}><boxGeometry args={[1.08, 0.08, 1.6]} /><meshStandardMaterial color="#3d5a9a" roughness={0.9} /></mesh>
      <mesh position={[0, 0.5, -0.82]}><boxGeometry args={[0.6, 0.12, 0.34]} /><meshStandardMaterial color="#e8e4f4" /></mesh>
      <mesh position={[0, 0.65, -1.1]}><boxGeometry args={[1.1, 1.3, 0.08]} /><meshStandardMaterial color="#1c2338" /></mesh>
    </group>
  );
}
export function Arch({ z, glow = 1 }: { z: number; glow?: number }) {
  return (
    <group position={[0, 0, z]}>
      <mesh position={[0, 0.95, 0]}><torusGeometry args={[1.15, 0.05, 16, 64]} /><meshBasicMaterial color="#7fe8ff" toneMapped={false} /></mesh>
      <mesh position={[0, 0.95, 0]}><circleGeometry args={[1.12, 48]} /><meshBasicMaterial color="#7fe8ff" transparent opacity={0.08 * glow} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
      <pointLight position={[0, 1.2, 0]} intensity={6 * glow} distance={3} color="#7fe8ff" />
    </group>
  );
}
export function Ball({ position }: { position: [number, number, number] }) {
  return <group position={position}><mesh><sphereGeometry args={[0.11, 24, 16]} /><meshStandardMaterial color="#ff7a2a" roughness={0.6} /></mesh>
    <mesh rotation={[0, 0, 0.6]}><torusGeometry args={[0.111, 0.006, 6, 32]} /><meshBasicMaterial color="#2a1206" /></mesh></group>;
}
// jagged electric arcs from a point; regenerate every frame (frame-seeded, deterministic)
export function Arcs({ from, frame, count = 7, len = 0.9, color = '#ffffff', intensity = 1 }: { from: THREE.Vector3; frame: number; count?: number; len?: number; color?: string; intensity?: number }) {
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const pts: number[] = [];
  for (let a = 0; a < count; a++) {
    const r = rng(frame * 31 + a * 7), dir = new THREE.Vector3(r() - 0.5, r() * 0.9 - 0.2, r() - 0.5).normalize();
    let p = from.clone();
    for (let s = 0; s < 6; s++) { const n = p.clone().addScaledVector(dir, (len * (0.6 + r() * 0.6)) / 6).add(new THREE.Vector3((r() - 0.5) * 0.08, (r() - 0.5) * 0.08, (r() - 0.5) * 0.08)); pts.push(p.x, p.y, p.z, n.x, n.y, n.z); p = n; }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return <lineSegments geometry={geo}><lineBasicMaterial color={color} transparent opacity={clamp(intensity)} blending={THREE.AdditiveBlending} depthWrite={false} /></lineSegments>;
}
// flickering chaos panels around the person (scene H)
export function Chaos({ frame, center }: { frame: number; center: [number, number, number] }) {
  const cols = ['#ff5a6e', '#ffffff', '#7fe8ff', '#ffc552'];
  return (
    <group position={center}>
      {Array.from({ length: 46 }, (_, i) => {
        const r = rng(i * 17 + 3), a = Math.PI * (1.05 + r() * 0.9), d = 0.6 + r() * 1.3, y = (r() - 0.4) * 2.2, on = hash(frame * 3.7 + i * 1.3) > 0.45;
        if (!on) return null; const s = 0.06 + r() * 0.22;
        return <mesh key={i} position={[Math.cos(a) * d, y, Math.sin(a) * d]} rotation={[r() * 3, r() * 3, 0]}><planeGeometry args={[s, s * (0.3 + r())]} /><meshBasicMaterial color={cols[Math.floor(hash(frame + i) * 4)]} transparent opacity={0.85} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>;
      })}
    </group>
  );
}
// "10%" made of particles; shatter 0..1 blows it apart
let SIGN: Float32Array | null = null;
function signPoints() {
  if (SIGN) return SIGN;
  const c = document.createElement('canvas'); c.width = 260; c.height = 120; const g = c.getContext('2d')!;
  g.fillStyle = '#fff'; g.font = 'bold 110px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10%', 130, 62);
  const d = g.getImageData(0, 0, 260, 120).data, pts: number[] = [];
  for (let y = 0; y < 120; y += 2) for (let x = 0; x < 260; x += 2) if (d[(y * 260 + x) * 4 + 3] > 128) pts.push((x - 130) * 0.0062, (60 - y) * 0.0062, 0);
  SIGN = Float32Array.from(pts); return SIGN;
}
export function TenSign({ position, shatter, t }: { position: [number, number, number]; shatter: number; t: number }) {
  const base = signPoints(), n = base.length / 3;
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(base.length), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(base.length), 3)); return g; }, [base]);
  const P = (geo.getAttribute('position') as THREE.BufferAttribute).array as Float32Array, C = (geo.getAttribute('color') as THREE.BufferAttribute).array as Float32Array;
  const gold = new THREE.Color('#ffc552'), red = new THREE.Color('#ff5a6e'), tmp = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const r1 = hash(i * 1.7), r2 = hash(i * 2.9 + 4), r3 = hash(i * 4.1 + 9), s = shatter * shatter;
    P[i * 3] = base[i * 3] + (r1 - 0.5) * 3.5 * s; P[i * 3 + 1] = base[i * 3 + 1] + (r2 - 0.3) * 2.5 * s - 1.2 * s * s; P[i * 3 + 2] = (r3 - 0.2) * 2.5 * s;
    tmp.copy(shatter > 0 ? red : gold).multiplyScalar((0.7 + 0.3 * Math.sin(t * 6 + r1 * 20)) * (1 - shatter * 0.85));
    C[i * 3] = tmp.r; C[i * 3 + 1] = tmp.g; C[i * 3 + 2] = tmp.b;
  }
  (geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true; (geo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  return <points geometry={geo} position={position}><pointsMaterial size={0.035} map={sprite()} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}
