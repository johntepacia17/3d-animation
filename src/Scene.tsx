import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Captions, type CaptionLine } from "./Captions";

// Example captions. Replace with output from `npm run transcribe` (see README).
const captions: CaptionLine[] = [
  { text: "Welcome to my 3D animation", startMs: 0, endMs: 2500 },
  { text: "Built with Three.js and Remotion", startMs: 2500, endMs: 5000 },
];

const SpinningBox = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // IMPORTANT: drive all animation from the frame number, never useFrame/clock,
  // so every rendered frame is deterministic.
  return (
    <mesh rotation={[t * 0.8, t * 1.2, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#4f8cff" />
    </mesh>
  );
};

export const Scene = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fade = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1020", opacity: fade }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <SpinningBox />
      </ThreeCanvas>

      {/* Audio: put a file in /public, then uncomment.
          import { Audio } from "@remotion/media"; import { staticFile } from "remotion";
          <Audio src={staticFile("music.mp3")} volume={0.6} /> */}

      <Captions lines={captions} />
    </AbsoluteFill>
  );
};
