// Thumb.tsx — 9:16 thumbnail still for the jet engine Shorts: glowing cutaway turbofan, big hook text, the four steps.
import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { loadFont } from '@remotion/google-fonts/Fredoka';
import { Engine, ENGINE_ROT } from './Engine3D';
import { SCENES } from './timeline';

const { fontFamily: TITLE } = loadFont('normal', { weights: ['700'], subsets: ['latin'] });
const GOLD = '#ffc552', CYAN = '#7fe8ff', CREAM = '#f3efe4', FIRE = '#ff7a2e';
const outline = (glow: string) => `0 0 34px ${glow}, 0 0 4px #000, 5px 5px 0 #02050c, -5px 5px 0 #02050c, 5px -5px 0 #02050c, -5px -5px 0 #02050c`;
const T = (SCENES.E[0] + SCENES.E[1]) / 2; // mid-"bang": cutaway fully open, combustor + exhaust glowing

function Cam() {
  const cam = useThree((s) => s.camera);
  // engine coords (x axial, y radial, z toward viewer) -> world: [y, -x, z]
  cam.position.set(0.5, 1.4, 15.5); cam.lookAt(0.2, 1.2, 0);
  return null;
}

export const JetThumb: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, #1d3552 0%, #050a14 72%)' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 40, near: 0.05, far: 100, position: [0.5, -0.3, 12.5] }}>
        <ambientLight intensity={0.6} />
        <hemisphereLight args={['#bcdcff', '#1a1410', 0.6]} />
        <directionalLight position={[-4, 6, 6]} intensity={2.2} color="#fff2e0" />
        <directionalLight position={[5, 2, -5]} intensity={1.6} color="#7fc8ff" />
        <directionalLight position={[0, -4, 6]} intensity={0.6} color="#9fb8ff" />
        <Cam />
        <group rotation={ENGINE_ROT}>
          <Engine t={T} scene="E" />
        </group>
      </ThreeCanvas>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,.7) 100%)' }} />
      <div style={{ position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 250, lineHeight: 1, color: GOLD, letterSpacing: 4, textShadow: outline('rgba(255,150,40,.95)') }}>JET</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 250, lineHeight: 1, color: CREAM, letterSpacing: 4, textShadow: outline(CYAN) }}>ENGINE</div>
      </div>
      <div style={{ position: 'absolute', bottom: 90, left: 0, right: 0, textAlign: 'center', fontFamily: TITLE, fontWeight: 700, fontSize: 84, letterSpacing: 3, textShadow: outline('#000') }}>
        <span style={{ color: CYAN }}>SUCK</span> <span style={{ color: '#a8d8ff' }}>SQUEEZE</span><br />
        <span style={{ color: FIRE }}>BANG</span> <span style={{ color: GOLD }}>BLOW</span>
      </div>
    </AbsoluteFill>
  );
};
