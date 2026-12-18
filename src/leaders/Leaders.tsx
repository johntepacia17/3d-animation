// Leaders.tsx — "What If Every World Leader Worked Only for the People?" (9:16). Silent picture; audio is mixed afterwards.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { CameraRig, World, bgFor } from './World';
import { Stars } from '../brain/Scene3D';
import { Overlay } from './Overlay';
import { sceneAt, warmth } from './timeline';

export const Leaders: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps, scene = sceneAt(t), warm = warmth(t), bg = bgFor(scene);
  const key = new THREE.Color('#9fb4d0').lerp(new THREE.Color('#ffd9a0'), warm), rimC = new THREE.Color('#7fb8ff').lerp(new THREE.Color('#ff9a60'), warm);
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 45, near: 0.05, far: 120, position: [0, 1.5, 5] }}>
        <color attach="background" args={[bg]} />
        <fog attach="fog" args={[bg, 9, 28]} />
        <ambientLight intensity={0.55 + 0.25 * warm} color={key} />
        <directionalLight position={[-3, 5, 4]} intensity={1.7} color={key} />
        <directionalLight position={[3, 3, -4]} intensity={2.0} color={rimC} />
        <pointLight position={[0, 3.2, 2]} intensity={9} distance={9} color={key} />
        <CameraRig t={t} scene={scene} />
        <Stars />
        <World t={t} scene={scene} />
      </ThreeCanvas>
      <Overlay t={t} scene={scene} />
    </AbsoluteFill>
  );
};
