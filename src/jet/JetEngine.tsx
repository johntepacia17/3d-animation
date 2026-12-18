// JetEngine.tsx — "How a Jet Engine Works" (9:16 Shorts/Reels). Turbofan cutaway: suck, squeeze, bang, blow + the bypass twist.
// Voiceover: public/jet-voiceover.mp3; word timings in words.json drive scenes, labels and captions.
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { CameraRig, Engine, ENGINE_ROT } from './Engine3D';
import { Overlay } from './Overlay';
import { AUDIO, sceneAt } from './timeline';

export const JetEngine: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps, scene = sceneAt(t);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, #13233a 0%, #050a14 70%)' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 40, near: 0.05, far: 100, position: [3.2, 8.5, 10.5] }}>
        <ambientLight intensity={0.55} />
        <hemisphereLight args={['#bcdcff', '#1a1410', 0.6]} />
        <directionalLight position={[-4, 6, 6]} intensity={2.2} color="#fff2e0" />
        <directionalLight position={[5, 2, -5]} intensity={1.6} color="#7fc8ff" />
        <directionalLight position={[0, -4, 6]} intensity={0.6} color="#9fb8ff" />
        <CameraRig t={t} />
        <group rotation={ENGINE_ROT}>
          <Engine t={t} scene={scene} />
        </group>
      </ThreeCanvas>
      <Overlay t={t} scene={scene} />
      <Audio src={staticFile(AUDIO)} />
    </AbsoluteFill>
  );
};
