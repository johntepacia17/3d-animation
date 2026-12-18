// Brain100.tsx — "What If You Used 100% of Your Brain?" (9:16). Person-led 3D scenes; silent video (audio is mixed afterwards).
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { CameraRig, Stars, World } from './Scene3D';
import { Overlay } from './Overlay';
import { sceneAt } from './timeline';

export const Brain100: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps, scene = sceneAt(t);
  const indoor = scene === 'D2' || scene === 'D3';
  return (
    <AbsoluteFill style={{ backgroundColor: '#03060d' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 45, near: 0.05, far: 120, position: [0, 1.5, 5] }}>
        <color attach="background" args={['#03060d']} />
        <fog attach="fog" args={['#03060d', 7, 24]} />
        <ambientLight intensity={indoor ? 0.9 : 0.6} />
        <directionalLight position={[-3, 5, 4]} intensity={indoor ? 1.6 : 1.9} color="#ffe6cc" />
        <directionalLight position={[3, 3, -4]} intensity={2.2} color="#7fe8ff" />
        <pointLight position={[0, 3, 2]} intensity={8} distance={8} color="#9fd8ff" />
        <CameraRig t={t} scene={scene} />
        <Stars />
        <World t={t} scene={scene} frame={frame} />
      </ThreeCanvas>
      <Overlay t={t} scene={scene} />
    </AbsoluteFill>
  );
};
