import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export type CaptionLine = { text: string; startMs: number; endMs: number };

export const Captions = ({ lines }: { lines: CaptionLine[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const active = lines.find((l) => ms >= l.startMs && ms < l.endMs);
  if (!active) return null;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 90 }}>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: 64,
          fontWeight: 700,
          color: "white",
          background: "rgba(0,0,0,0.55)",
          padding: "12px 28px",
          borderRadius: 16,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
