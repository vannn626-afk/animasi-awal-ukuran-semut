import React from "react";
import { useCurrentFrame } from "remotion";
import { CharacterId } from "../timeline";

export type Mood =
  | "happy"
  | "shocked"
  | "panic"
  | "deadpan"
  | "genius"
  | "drowning";

export type StickBeanProps = {
  id: CharacterId;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood?: Mood;
  isTalking?: boolean;
  isRunning?: boolean;
  armsUp?: boolean;
  holdingPointer?: boolean;
  holdingPhone?: boolean;
  rotation?: number;
};

export const CHARACTER_META: Record<
  CharacterId,
  { name: string; color: string }
> = {
  jaka: { name: "Jaka", color: "#f97316" },
  tio: { name: "Tio", color: "#0284c7" },
  laras: { name: "Laras", color: "#16a34a" },
  mamat: { name: "Pak Mamat", color: "#92400e" },
};

export const StickBean: React.FC<StickBeanProps> = ({
  id,
  x,
  y,
  scale = 1,
  flipX = false,
  mood = "happy",
  isTalking = false,
  isRunning = false,
  armsUp = false,
  holdingPointer = false,
  holdingPhone = false,
  rotation = 0,
}) => {
  const frame = useCurrentFrame();
  const runCycle = isRunning ? Math.sin(frame * 0.7) : 0;
  const idleBob = isRunning
    ? Math.abs(Math.sin(frame * 0.7)) * -14
    : Math.sin(frame * 0.1 + x * 0.01) * 4;
  const talkMouthH = isTalking ? 10 + Math.abs(Math.sin(frame * 0.65)) * 12 : 0;

  const legL = isRunning ? runCycle * 32 : 0;
  const legR = isRunning ? -runCycle * 32 : 0;
  const armL = armsUp ? -125 : isRunning ? -runCycle * 35 : Math.sin(frame * 0.08) * 6;
  const armR = armsUp
    ? 125
    : holdingPointer
    ? -65 + Math.sin(frame * 0.25) * 10
    : holdingPhone
    ? -48
    : isRunning
    ? runCycle * 35
    : -Math.sin(frame * 0.08) * 6;

  const bodyFill =
    id === "jaka"
      ? "#facc15"
      : id === "tio"
      ? "#38bdf8"
      : id === "laras"
      ? "#4ade80"
      : "#92400e";

  const glintShift = (frame % 45) * 3 - 40;

  return (
    <g
      transform={`translate(${x}, ${y + idleBob}) rotate(${rotation}) scale(${
        flipX ? -scale : scale
      }, ${scale})`}
    >
      {/* Ground Contact Shadow */}
      <ellipse cx={0} cy={128} rx={42} ry={11} fill="rgba(15,23,42,0.2)" />

      {/* Legs */}
      <g transform={`translate(-16, 72) rotate(${legL})`}>
        <path
          d="M 0 0 L -4 48 L -14 52"
          stroke="#111827"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      <g transform={`translate(16, 72) rotate(${legR})`}>
        <path
          d="M 0 0 L 4 48 L 16 52"
          stroke="#111827"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Left Arm */}
      <g transform={`translate(-38, 12) rotate(${armL})`}>
        <path
          d="M 0 0 Q -26 24 -22 50"
          stroke="#111827"
          strokeWidth={10}
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Right Arm */}
      <g transform={`translate(38, 12) rotate(${armR})`}>
        <path
          d="M 0 0 Q 26 24 22 50"
          stroke="#111827"
          strokeWidth={10}
          strokeLinecap="round"
          fill="none"
        />
        {holdingPointer && (
          <line
            x1={22}
            y1={50}
            x2={105}
            y2={-20}
            stroke="#78350f"
            strokeWidth={7}
            strokeLinecap="round"
          />
        )}
        {holdingPhone && (
          <g transform="translate(18, 30) rotate(-18)">
            <rect
              x={-12}
              y={-22}
              width={24}
              height={40}
              rx={5}
              fill="#0f172a"
              stroke="#111827"
              strokeWidth={4}
            />
            <rect x={-8} y={-16} width={16} height={28} rx={2} fill="#38bdf8" />
          </g>
        )}
      </g>

      {/* Capsule Bean Torso */}
      <rect
        x={-44}
        y={-18}
        width={88}
        height={100}
        rx={42}
        fill={bodyFill}
        stroke="#111827"
        strokeWidth={7}
      />

      {/* Character-Specific Outfit Details */}
      {id === "jaka" && (
        <path
          d="M -22 -14 Q 0 6 22 -14"
          fill="none"
          stroke="#ea580c"
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}

      {id === "tio" && (
        <g>
          <path d="M -20 -15 L 0 4 L 20 -15" fill="#e0f2fe" stroke="#111827" strokeWidth={5} />
          <rect x={10} y={18} width={20} height={22} rx={4} fill="#0284c7" stroke="#111827" strokeWidth={4} />
          <line x1={18} y1={8} x2={18} y2={20} stroke="#ef4444" strokeWidth={4} />
        </g>
      )}

      {id === "laras" && (
        <g>
          <line x1={-12} y1={-8} x2={-12} y2={26} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          <line x1={12} y1={-8} x2={12} y2={26} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          <path d="M -26 48 Q 0 64 26 48" fill="none" stroke="#15803d" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}

      {id === "mamat" && (
        <g>
          {/* Batik Diamond Motifs */}
          {[-18, 18].map((bx, i) => (
            <g key={i}>
              <polygon
                points={`${bx},6 ${bx + 10},18 ${bx},30 ${bx - 10},18`}
                fill="#f59e0b"
                stroke="#451a03"
                strokeWidth={2.5}
              />
              <polygon
                points={`${bx},42 ${bx + 10},54 ${bx},66 ${bx - 10},54`}
                fill="#f59e0b"
                stroke="#451a03"
                strokeWidth={2.5}
              />
            </g>
          ))}
          <line x1={0} y1={-16} x2={0} y2={80} stroke="#451a03" strokeWidth={4} />
        </g>
      )}

      {/* Laras Side Ponytail (behind head) */}
      {id === "laras" && (
        <path
          d="M -38 -62 Q -74 -58 -68 -16 Q -48 -24 -42 -42 Z"
          fill="#1f2937"
          stroke="#111827"
          strokeWidth={6}
        />
      )}

      {/* Head */}
      <circle
        cx={0}
        cy={-62}
        r={44}
        fill={id === "mamat" ? "#e7b88d" : "#fde2c4"}
        stroke="#111827"
        strokeWidth={7}
      />

      {/* Headgear / Hair */}
      {id === "jaka" && (
        <g>
          <path
            d="M -42 -74 Q -40 -122 0 -122 Q 40 -122 42 -74 Z"
            fill="#f97316"
            stroke="#111827"
            strokeWidth={6}
          />
          <rect
            x={-46}
            y={-82}
            width={92}
            height={18}
            rx={9}
            fill="#ea580c"
            stroke="#111827"
            strokeWidth={6}
          />
        </g>
      )}

      {id === "tio" && (
        <path
          d="M -42 -74 Q -24 -116 14 -112 Q 44 -106 42 -72 Q 16 -88 -12 -86 Q -32 -84 -42 -74 Z"
          fill="#1e293b"
          stroke="#111827"
          strokeWidth={6}
        />
      )}

      {id === "laras" && (
        <path
          d="M -44 -66 Q -42 -114 0 -112 Q 44 -112 44 -66 Q 20 -86 -10 -86 Q -32 -84 -44 -66 Z"
          fill="#1f2937"
          stroke="#111827"
          strokeWidth={6}
        />
      )}

      {id === "mamat" && (
        <rect
          x={-38}
          y={-122}
          width={76}
          height={42}
          rx={10}
          fill="#1e293b"
          stroke="#111827"
          strokeWidth={6}
        />
      )}

      {/* Eyes */}
      {mood === "shocked" || mood === "panic" || mood === "drowning" ? (
        <g>
          <circle cx={-15} cy={-62} r={11} fill="#ffffff" stroke="#111827" strokeWidth={4.5} />
          <circle cx={-15} cy={-62} r={3.5} fill="#111827" />
          <circle cx={15} cy={-62} r={11} fill="#ffffff" stroke="#111827" strokeWidth={4.5} />
          <circle cx={15} cy={-62} r={3.5} fill="#111827" />
        </g>
      ) : mood === "deadpan" ? (
        <g>
          <circle cx={-15} cy={-60} r={5.5} fill="#111827" />
          <circle cx={15} cy={-60} r={5.5} fill="#111827" />
          <line x1={-25} y1={-66} x2={-5} y2={-66} stroke="#111827" strokeWidth={5} strokeLinecap="round" />
          <line x1={5} y1={-66} x2={25} y2={-66} stroke="#111827" strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx={-15} cy={-62} r={6} fill="#111827" />
          <circle cx={15} cy={-62} r={6} fill="#111827" />
        </g>
      )}

      {/* Tio's Signature Round Glasses */}
      {id === "tio" && (
        <g>
          <circle
            cx={-16}
            cy={-62}
            r={14}
            fill={mood === "genius" ? "rgba(255,255,255,0.85)" : "rgba(224,242,254,0.35)"}
            stroke="#111827"
            strokeWidth={5}
          />
          <circle
            cx={16}
            cy={-62}
            r={14}
            fill={mood === "genius" ? "rgba(255,255,255,0.85)" : "rgba(224,242,254,0.35)"}
            stroke="#111827"
            strokeWidth={5}
          />
          <line x1={-2} y1={-62} x2={2} y2={-62} stroke="#111827" strokeWidth={5} />
          {mood === "genius" && (
            <line
              x1={-24 + Math.max(-10, Math.min(10, glintShift * 0.2))}
              y1={-70}
              x2={-10 + Math.max(-10, Math.min(10, glintShift * 0.2))}
              y2={-54}
              stroke="#ffffff"
              strokeWidth={5}
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {/* Pak Mamat Mustache */}
      {id === "mamat" && (
        <path
          d="M -22 -44 Q -10 -54 0 -46 Q 10 -54 22 -44 Q 10 -38 0 -42 Q -10 -38 -22 -44 Z"
          fill="#111827"
        />
      )}

      {/* Mouth */}
      {mood === "panic" || mood === "drowning" ? (
        <rect
          x={-14}
          y={-44}
          width={28}
          height={18}
          rx={8}
          fill="#991b1b"
          stroke="#111827"
          strokeWidth={4.5}
        />
      ) : mood === "shocked" ? (
        <circle cx={0} cy={-38} r={9} fill="#991b1b" stroke="#111827" strokeWidth={4.5} />
      ) : isTalking && talkMouthH > 4 ? (
        <ellipse
          cx={0}
          cy={-38}
          rx={12}
          ry={talkMouthH * 0.45}
          fill="#991b1b"
          stroke="#111827"
          strokeWidth={4}
        />
      ) : mood === "deadpan" ? (
        <line x1={-12} y1={-38} x2={12} y2={-38} stroke="#111827" strokeWidth={5} strokeLinecap="round" />
      ) : (
        <path
          d="M -14 -42 Q 0 -28 14 -42"
          fill="none"
          stroke="#111827"
          strokeWidth={5}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};
