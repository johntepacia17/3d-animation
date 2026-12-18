// Thumb.tsx — thumbnail still for the leaders video: YOU in front of a round table of leaders, gold light, "NO CORRUPTION?" hook.
import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { loadFont } from '@remotion/google-fonts/Fredoka';
import { Person, POSES, solve } from '../brain/character';
import { Floor, Glow } from '../brain/props3d';
import { Stars } from '../brain/Scene3D';
import { Leader, ringPos, Table, CoinFlow } from './props';

const { fontFamily: TITLE } = loadFont('normal', { weights: ['700'], subsets: ['latin'] });
const GOLD = '#ffc552', CREAM = '#f3efe4', CYAN = '#7fe8ff';
const outline = (glow: string) => `0 0 34px ${glow}, 0 0 4px #000, 4px 4px 0 #02050c, -4px 4px 0 #02050c, 4px -4px 0 #02050c, -4px -4px 0 #02050c`;

function Cam() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.set(0, 1.9, 5.8); camera.lookAt(0, 1.15, -0.4); camera.updateProjectionMatrix();
  return null;
}

export const LeadersThumb: React.FC = () => {
  const { width, height } = useVideoConfig();
  const key = new THREE.Color('#ffd9a0');
  return (
    <AbsoluteFill style={{ backgroundColor: '#03060d' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 45, near: 0.05, far: 120, position: [0, 3.1, 6.2] }}>
        <color attach="background" args={['#03060d']} />
        <fog attach="fog" args={['#03060d', 9, 28]} />
        <ambientLight intensity={0.75} color={key} />
        <directionalLight position={[-3, 5, 4]} intensity={1.9} color={key} />
        <directionalLight position={[3, 3, -4]} intensity={2.2} color="#ff9a60" />
        <pointLight position={[0, 3.2, 2]} intensity={10} distance={9} color={key} />
        <Cam />
        <Stars />
        <Floor />
        <Glow position={[0, 1.3, -1.6]} size={6} color={GOLD} opacity={0.32} />
        <group position={[0, 0, -1.3]}>
          <Table warm={1} radius={0.95} />
          {[-0.95, -0.5, 0, 0.5, 0.95].map((d, i) => { const r = ringPos(i, 1, 1.7, Math.PI + d); return <Leader key={i} i={i} pos={r.pos} yaw={r.yaw} pose={POSES.stand} glow={0.3} glowColor="#ffd27a" />; })}
          <CoinFlow t={1.2} from={[0, 1.0, 0]} to={[0.8, 2.3, 0.2]} start={0} n={6} lift={0.5} />
          <CoinFlow t={1.2} from={[0, 1.0, 0]} to={[-0.8, 2.3, -0.1]} start={0} n={6} lift={0.5} />
        </group>
        <Person j={solve({ ...POSES.power, lean: -0.04 }, [0, 0, 1.5], [0, 0, 0])} look={{ eyeGlow: 0.35, eyeColor: '#ffe28a', headGlow: 0.7, headGlowColor: GOLD }} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.6) 100%)' }} />
      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 250, lineHeight: 1, color: GOLD, letterSpacing: 2, textShadow: outline('rgba(255,150,40,.95)') }}>NO</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 132, lineHeight: 1.05, color: CREAM, letterSpacing: 2, textShadow: outline(CYAN) }}>CORRUPTION?</div>
      </div>
    </AbsoluteFill>
  );
};
