// Thumb.tsx — thumbnail still for the brain video: powered-up 3D person under a big glowing brain, "100% BRAIN?" hook text.
import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { loadFont } from '@remotion/google-fonts/Fredoka';
import { Person, POSES, solve, Pose } from './character';
import { Brain3D, Stars } from './Scene3D';
import { Floor, Glow, Arcs } from './props3d';

const { fontFamily: TITLE } = loadFont('normal', { weights: ['700'], subsets: ['latin'] });
const GOLD = '#ffc552', CYAN = '#7fe8ff', CREAM = '#f3efe4';
const outline = (glow: string) => `0 0 34px ${glow}, 0 0 4px #000, 4px 4px 0 #02050c, -4px 4px 0 #02050c, 4px -4px 0 #02050c, -4px -4px 0 #02050c`;

function Cam() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.set(0.4, 1.45, 4.4); camera.lookAt(0, 1.55, 0); camera.updateProjectionMatrix();
  return null;
}

export const BrainThumb: React.FC = () => {
  const { width, height } = useVideoConfig();
  const pose: Pose = { ...POSES.power, lean: -0.06 };
  const j = solve(pose);
  return (
    <AbsoluteFill style={{ backgroundColor: '#03060d' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 45, near: 0.05, far: 120, position: [0.4, 1.45, 4.4] }}>
        <color attach="background" args={['#03060d']} />
        <fog attach="fog" args={['#03060d', 8, 26]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[-3, 5, 4]} intensity={1.9} color="#ffe6cc" />
        <directionalLight position={[3, 3, -4]} intensity={2.4} color="#7fe8ff" />
        <pointLight position={[0, 3, 2]} intensity={10} distance={8} color="#9fd8ff" />
        <Cam />
        <Stars />
        <Floor />
        <Glow position={[0, 1.2, -0.4]} size={4.2} color={GOLD} opacity={0.55} />
        <Glow position={[0, 2.05, -0.3]} size={2.4} color={CYAN} opacity={0.3} />
        <Person j={j} look={{ eyeGlow: 0.5, eyeColor: '#ffe28a', headGlow: 0.9, headGlowColor: GOLD }} />
        <Brain3D t={2.2} mode="fill" frac={1} scale={0.56} position={[0, 2.02, -0.1]} size={0.026} spin={0.2} />
        <Arcs from={j.head} frame={11} count={8} len={1.1} color="#fff3c8" intensity={0.9} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.65) 100%)' }} />
      <div style={{ position: 'absolute', top: 40, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 330, lineHeight: 1, color: GOLD, letterSpacing: 4, textShadow: outline('rgba(255,150,40,.95)') }}>100%</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 168, lineHeight: 1.05, color: CREAM, letterSpacing: 4, textShadow: outline(CYAN) }}>BRAIN?</div>
      </div>
    </AbsoluteFill>
  );
};
