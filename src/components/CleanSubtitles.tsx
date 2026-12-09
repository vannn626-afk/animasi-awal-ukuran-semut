import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TimelineSegment } from "../timeline";
import { CHARACTER_META } from "./StickBean";

const renderHighlighted = (text: string, highlight: string) => {
  if (!highlight || !text.toLowerCase().includes(highlight.toLowerCase())) {
    return <span>{text}</span>;
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  return (
    <>
      <span>{text.slice(0, idx)}</span>
      <span style={{ color: "#fde047" }}>{text.slice(idx, idx + highlight.length)}</span>
      <span>{text.slice(idx + highlight.length)}</span>
    </>
  );
};

export const CleanSubtitles: React.FC<{ segment: TimelineSegment }> = ({ segment }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - segment.start);

  const subScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const bubbleScale = spring({
    frame: localFrame - 2,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const meta = segment.speaker ? CHARACTER_META[segment.speaker] : null;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        fontFamily: "'Arial Rounded MT Bold', 'Nunito', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Comic Speech Bubble for Character Dialogue */}
      {segment.bubble && meta && (
        <div
          style={{
            position: "absolute",
            top: 185,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${Math.max(0.01, bubbleScale)})`,
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "7px solid #111827",
              borderRadius: 32,
              padding: "18px 34px",
              boxShadow: "0 10px 0 #111827",
              textAlign: "center",
              maxWidth: 860,
            }}
          >
            <div
              style={{
                display: "inline-block",
                backgroundColor: meta.color,
                color: "#ffffff",
                padding: "4px 18px",
                borderRadius: 999,
                fontSize: 24,
                fontWeight: 900,
                border: "4px solid #111827",
                marginBottom: 8,
                textTransform: "uppercase",
              }}
            >
              {meta.name}
            </div>
            <div
              style={{
                color: "#111827",
                fontSize: 38,
                fontWeight: 900,
                lineHeight: 1.2,
              }}
            >
              {segment.bubble}
            </div>
          </div>
        </div>
      )}

      {/* Reference-Style Clean Outlined Subtitle (Bottom) */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${0.9 + subScale * 0.1})`,
        }}
      >
        <div
          style={{
            color: "#ffffff",
            fontSize: 54,
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1.24,
            WebkitTextStroke: "4px #111827",
            paintOrder: "stroke fill",
            textShadow: "0 6px 0 #111827, 0 10px 24px rgba(0,0,0,0.45)",
          }}
        >
          {renderHighlighted(segment.text, segment.highlight)}
        </div>

        {segment.scene === "cta" && (
          <div
            style={{
              marginTop: 28,
              backgroundColor: "#facc15",
              color: "#111827",
              padding: "14px 38px",
              borderRadius: 999,
              border: "6px solid #111827",
              boxShadow: "0 8px 0 #111827",
              fontSize: 36,
              fontWeight: 900,
            }}
          >
            Tulis di komentar: kuat berapa hari?
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
