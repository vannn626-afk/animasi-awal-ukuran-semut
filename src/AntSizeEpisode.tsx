import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getActiveSegment } from "./timeline";
import { StickBean } from "./components/StickBean";
import { CleanSubtitles } from "./components/CleanSubtitles";

const TerraceBackground: React.FC<{ isZing?: boolean }> = ({ isZing = false }) => {
  return (
    <g>
      {/* Bright Indonesian Morning Sky */}
      <rect x={0} y={0} width={1080} height={1920} fill={isZing ? "#e0f2fe" : "#7dd3fc"} />
      {/* Fluffy Clouds */}
      <g fill="#ffffff" stroke="#111827" strokeWidth={5}>
        <ellipse cx={210} cy={220} rx={95} ry={45} />
        <ellipse cx={280} cy={210} rx={70} ry={38} />
        <ellipse cx={860} cy={310} rx={110} ry={48} />
      </g>
      {/* Palm Tree */}
      <g transform="translate(880, 620)">
        <path d="M 0 0 Q 25 180 15 380" stroke="#78350f" strokeWidth={28} fill="none" />
        <path d="M 0 0 Q -120 -40 -160 40" stroke="#16a34a" strokeWidth={24} strokeLinecap="round" fill="none" />
        <path d="M 0 0 Q 120 -50 170 30" stroke="#16a34a" strokeWidth={24} strokeLinecap="round" fill="none" />
        <path d="M 0 0 Q -90 -100 -130 -60" stroke="#22c55e" strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d="M 0 0 Q 95 -105 140 -55" stroke="#22c55e" strokeWidth={22} strokeLinecap="round" fill="none" />
      </g>
      {/* House Wall & Orange Roof */}
      <rect x={60} y={560} width={760} height={540} fill="#fef3c7" stroke="#111827" strokeWidth={8} />
      <polygon points="10,580 440,380 870,580" fill="#ea580c" stroke="#111827" strokeWidth={8} />
      {/* Window & Door */}
      <rect x={160} y={700} width={180} height={170} rx={12} fill="#bae6fd" stroke="#111827" strokeWidth={7} />
      <line x1={250} y1={700} x2={250} y2={870} stroke="#111827" strokeWidth={6} />
      <line x1={160} y1={785} x2={340} y2={785} stroke="#111827" strokeWidth={6} />
      <rect x={510} y={690} width={190} height={410} rx={10} fill="#92400e" stroke="#111827" strokeWidth={7} />
      <circle cx={665} cy={900} r={12} fill="#facc15" stroke="#111827" strokeWidth={4} />
      {/* Grass Yard & Ceramic Terrace Floor */}
      <rect x={0} y={1080} width={1080} height={840} fill="#86efac" stroke="#111827" strokeWidth={7} />
      <polygon points="0,1130 1080,1130 1080,1620 0,1620" fill="#f1f5f9" stroke="#111827" strokeWidth={7} />
      {/* Floor Tile Lines */}
      {[180, 360, 540, 720, 900].map((tx) => (
        <line key={tx} x1={tx} y1={1130} x2={tx} y2={1620} stroke="#cbd5e1" strokeWidth={5} />
      ))}
      <line x1={0} y1={1340} x2={1080} y2={1340} stroke="#cbd5e1" strokeWidth={5} />
    </g>
  );
};

export const AntSizeEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const segment = getActiveSegment(frame);
  const { scene, speaker } = segment;
  const localFrame = Math.max(0, frame - segment.start);

  const quakeShakeX =
    scene === "cat_quake" || scene === "cat_godzilla"
      ? (random(`qx-${frame}`) - 0.5) * (scene === "cat_quake" ? 34 : 18)
      : 0;
  const quakeShakeY =
    scene === "cat_quake" || scene === "cat_godzilla"
      ? (random(`qy-${frame}`) - 0.5) * (scene === "cat_quake" ? 34 : 18)
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef9c3" }}>
      <Audio src={staticFile("voiceover.mp3")} />

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          transform: `translate(${quakeShakeX}px, ${quakeShakeY}px)`,
        }}
      >
        {/* SCENE 1: HOOK RULER (1 CM VS SEMUT) */}
        {scene === "hook_ruler" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#fef08a" />
            {/* Notebook Grid Background */}
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={`h-${i}`} x1={0} y1={i * 110} x2={1080} y2={i * 110} stroke="rgba(180,83,9,0.12)" strokeWidth={3} />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 110} y1={0} x2={i * 110} y2={1920} stroke="rgba(180,83,9,0.12)" strokeWidth={3} />
            ))}

            {/* Top Title Badge */}
            <rect x={140} y={140} width={800} height={130} rx={30} fill="#ef4444" stroke="#111827" strokeWidth={8} />
            <text x={540} y={224} textAnchor="middle" fill="#ffffff" fontSize={54} fontWeight={900} fontFamily="system-ui">
              GIMANA KALO = 1 CM?!
            </text>

            {/* Giant Yellow Ruler */}
            <g transform="translate(120, 1280)">
              <rect x={0} y={0} width={840} height={180} rx={18} fill="#facc15" stroke="#111827" strokeWidth={8} />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((cm) => (
                <g key={cm} transform={`translate(${60 + cm * 105}, 0)`}>
                  <line x1={0} y1={0} x2={0} y2={cm % 2 === 0 ? 75 : 48} stroke="#111827" strokeWidth={7} />
                  <text x={0} y={135} textAnchor="middle" fill="#111827" fontSize={40} fontWeight={900} fontFamily="system-ui">
                    {cm}cm
                  </text>
                </g>
              ))}
            </g>

            {/* Jaka shrinking next to an Ant */}
            {(() => {
              const shrinkScale = interpolate(frame, [20, 140], [2.4, 1.05], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <StickBean
                  id="jaka"
                  x={320}
                  y={1120}
                  scale={shrinkScale}
                  mood={frame > 90 ? "shocked" : "happy"}
                  armsUp={frame > 90}
                />
              );
            })()}

            {/* Friendly Big Black Ant (Same size as Jaka!) */}
            <g transform={`translate(730, ${1165 + Math.sin(frame * 0.15) * 6})`}>
              <ellipse cx={-65} cy={30} rx={48} ry={34} fill="#1f2937" stroke="#111827" strokeWidth={7} />
              <ellipse cx={5} cy={22} rx={36} ry={28} fill="#1f2937" stroke="#111827" strokeWidth={7} />
              <circle cx={68} cy={10} r={34} fill="#1f2937" stroke="#111827" strokeWidth={7} />
              <circle cx={78} cy={4} r={7} fill="#ffffff" />
              <circle cx={80} cy={4} r={3} fill="#111827" />
              <path d="M 85 -18 Q 115 -65 135 -48" stroke="#111827" strokeWidth={6} fill="none" />
              <path d="M 70 -22 Q 90 -75 112 -65" stroke="#111827" strokeWidth={6} fill="none" />
              {/* Ant Legs */}
              <path d="M -30 48 L -55 95 M 0 46 L -5 95 M 25 46 L 48 95" stroke="#111827" strokeWidth={8} strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* SCENE 2: TERRACE NORMAL & ZING SHRINK */}
        {(scene === "terrace_normal" || scene === "terrace_zing") && (
          <g>
            <TerraceBackground isZing={scene === "terrace_zing"} />
            {/* Small Terrace Table with Tahu Isi & Es Teh */}
            <g transform="translate(540, 1290)">
              <rect x={-130} y={0} width={260} height={26} rx={8} fill="#b45309" stroke="#111827" strokeWidth={6} />
              <rect x={-105} y={26} width={22} height={110} fill="#78350f" stroke="#111827" strokeWidth={6} />
              <rect x={83} y={26} width={22} height={110} fill="#78350f" stroke="#111827" strokeWidth={6} />
              {/* Plate of Tahu */}
              <ellipse cx={-35} cy={-4} rx={52} ry={14} fill="#ffffff" stroke="#111827" strokeWidth={5} />
              <rect x={-55} y={-28} width={40} height={24} rx={6} fill="#d97706" stroke="#111827" strokeWidth={5} />
              {/* Es Teh Glass */}
              <rect x={45} y={-55} width={42} height={54} rx={6} fill="#d97706" stroke="#111827" strokeWidth={5} />
            </g>

            {(() => {
              const shrink =
                scene === "terrace_zing"
                  ? interpolate(localFrame, [0, 45], [1.15, 0.22], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1.15;
              const yPos =
                scene === "terrace_zing"
                  ? interpolate(localFrame, [0, 45], [1300, 1415], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1300;
              return (
                <>
                  <StickBean id="jaka" x={190} y={yPos} scale={shrink} mood={scene === "terrace_zing" ? "panic" : "happy"} armsUp={scene === "terrace_zing"} />
                  <StickBean id="tio" x={365} y={yPos} scale={shrink} mood={scene === "terrace_zing" ? "shocked" : "happy"} />
                  <StickBean id="laras" x={720} y={yPos} scale={shrink} mood="deadpan" holdingPhone />
                  <StickBean id="mamat" x={895} y={yPos} scale={shrink} mood={scene === "terrace_zing" ? "panic" : "happy"} armsUp={scene === "terrace_zing"} />
                </>
              );
            })()}

            {/* Comic ZING Flash */}
            {scene === "terrace_zing" && localFrame < 40 && (
              <g>
                <polygon
                  points="540,420 620,660 880,620 680,790 820,1020 560,880 340,1040 430,800 200,660 460,660"
                  fill="#fde047"
                  stroke="#111827"
                  strokeWidth={10}
                  opacity={0.92}
                />
                <text x={540} y={800} textAnchor="middle" fill="#dc2626" fontSize={130} fontWeight={900} stroke="#111827" strokeWidth={5} fontFamily="system-ui">
                  ZING!!
                </text>
              </g>
            )}
          </g>
        )}

        {/* SCENE 3: GIANT TERRACE & TAHU ISI LIKE 2-STORY HOUSE */}
        {scene === "giant_terrace" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#bae6fd" />
            {/* Massive Perspective Tile Floor */}
            <rect x={0} y={1080} width={1080} height={840} fill="#f8fafc" stroke="#111827" strokeWidth={8} />
            <line x1={540} y1={1080} x2={540} y2={1920} stroke="#94a3b8" strokeWidth={12} />
            <line x1={0} y1={1420} x2={1080} y2={1420} stroke="#94a3b8" strokeWidth={12} />

            {/* Giant Gorengan Tahu Isi Towering like a 2-Story House */}
            <g transform="translate(560, 420)">
              <rect x={-260} y={0} width={520} height={740} rx={58} fill="#d97706" stroke="#111827" strokeWidth={12} />
              <rect x={-220} y={40} width={440} height={660} rx={42} fill="#f59e0b" />
              {/* Crispy bumps & veggie stuffing peek */}
              <circle cx={-100} cy={190} r={28} fill="#b45309" />
              <circle cx={110} cy={310} r={34} fill="#b45309" />
              <circle cx={-70} cy={480} r={30} fill="#b45309" />
              <path d="M -255 460 Q -140 420 -80 510 Q -150 560 -255 540 Z" fill="#22c55e" stroke="#111827" strokeWidth={8} />
              {/* Comparison Label */}
              <rect x={-190} y={-95} width={380} height={72} rx={20} fill="#ffffff" stroke="#111827" strokeWidth={6} />
              <text x={0} y={-46} textAnchor="middle" fill="#111827" fontSize={34} fontWeight={900} fontFamily="system-ui">
                1 TAHU ISI = RUMAH 2 LT
              </text>
            </g>

            {/* Tiny Characters Looking Up in Awe */}
            <StickBean id="jaka" x={180} y={1340} scale={0.95} mood="shocked" armsUp />
            <StickBean id="tio" x={340} y={1360} scale={0.95} mood="shocked" />
            <StickBean id="laras" x={880} y={1360} scale={0.95} mood="deadpan" flipX holdingPhone />
          </g>
        )}

        {/* SCENE 4: JAKA HUGGING GIANT RICE GRAIN */}
        {scene === "jaka_rice" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#fef3c7" />
            <rect x={0} y={1220} width={1080} height={700} fill="#e2e8f0" stroke="#111827" strokeWidth={8} />

            {/* Giant Instant Noodle Pack in Background */}
            <g transform="translate(760, 560) rotate(8)">
              <rect x={-210} y={0} width={420} height={600} rx={24} fill="#ef4444" stroke="#111827" strokeWidth={10} />
              <rect x={-170} y={90} width={340} height={160} rx={16} fill="#facc15" stroke="#111827" strokeWidth={7} />
              <text x={0} y={190} textAnchor="middle" fill="#111827" fontSize={54} fontWeight={900} fontFamily="system-ui">
                MI SE-RT
              </text>
            </g>

            {/* Giant Rice Grain (Sebutir Nasi Segede Bantal Guling) */}
            <g transform={`translate(430, ${1020 + Math.sin(frame * 0.2) * 8}) rotate(-18)`}>
              <ellipse cx={0} cy={0} rx={150} ry={290} fill="#ffffff" stroke="#111827" strokeWidth={12} />
              <ellipse cx={-45} cy={-95} rx={36} ry={95} fill="#f1f5f9" />
              <text x={0} y={15} textAnchor="middle" fill="#64748b" fontSize={36} fontWeight={900} fontFamily="system-ui">
                1 BUTIR NASI
              </text>
            </g>

            {/* Happy Jaka Hugging the Rice */}
            <StickBean
              id="jaka"
              x={300}
              y={1140}
              scale={1.45}
              mood="happy"
              isTalking={speaker === "jaka"}
              armsUp
            />
          </g>
        )}

        {/* SCENE 5: TIO SCIENCE CUTAWAY — PARACHUTE PHYSICS */}
        {scene === "tio_parachute" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#e0f2fe" />
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={`gh-${i}`} x1={0} y1={i * 110} x2={1080} y2={i * 110} stroke="rgba(2,132,199,0.14)" strokeWidth={3} />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={`gv-${i}`} x1={i * 110} y1={0} x2={i * 110} y2={1920} stroke="rgba(2,132,199,0.14)" strokeWidth={3} />
            ))}

            {/* Diagram Header */}
            <rect x={110} y={100} width={860} height={100} rx={24} fill="#0284c7" stroke="#111827" strokeWidth={8} />
            <text x={540} y={168} textAnchor="middle" fill="#ffffff" fontSize={44} fontWeight={900} fontFamily="system-ui">
              FAKTA SAINS: PARASUT UDARA!
            </text>

            {/* Giant Dining Table Edge (100-Story Building) */}
            <rect x={0} y={440} width={250} height={1160} fill="#92400e" stroke="#111827" strokeWidth={9} />
            <rect x={0} y={410} width={310} height={70} rx={12} fill="#d97706" stroke="#111827" strokeWidth={9} />
            <text x={125} y={920} textAnchor="middle" fill="#fef3c7" fontSize={36} fontWeight={900} fontFamily="system-ui" transform="rotate(-90 125 920)">
              MEJA = GEDUNG 100 LT
            </text>

            {/* Upward Air Resistance Arrows */}
            {[460, 620, 780].map((ax, i) => {
              const offset = ((frame * 8 + i * 90) % 340);
              return (
                <g key={i} transform={`translate(${ax}, ${1340 - offset})`}>
                  <line x1={0} y1={110} x2={0} y2={0} stroke="#0284c7" strokeWidth={12} strokeLinecap="round" />
                  <polygon points="-24,28 0,-12 24,28" fill="#0284c7" />
                </g>
              );
            })}

            {/* Jaka Floating Safely Down with Air Parachute */}
            {(() => {
              const fallY = 580 + ((frame * 3) % 440);
              const swayX = 590 + Math.sin(frame * 0.12) * 65;
              return (
                <g>
                  <path
                    d={`M ${swayX - 110} ${fallY - 120} Q ${swayX} ${fallY - 250} ${swayX + 110} ${fallY - 120} Z`}
                    fill="#38bdf8"
                    stroke="#111827"
                    strokeWidth={7}
                  />
                  <line x1={swayX - 95} y1={fallY - 120} x2={swayX - 24} y2={fallY - 20} stroke="#111827" strokeWidth={4} />
                  <line x1={swayX + 95} y1={fallY - 120} x2={swayX + 24} y2={fallY - 20} stroke="#111827" strokeWidth={4} />
                  <StickBean id="jaka" x={swayX} y={fallY} scale={0.9} mood="happy" armsUp />
                </g>
              );
            })()}

            {/* Tio Explaining with Glinting Glasses */}
            <StickBean
              id="tio"
              x={870}
              y={1350}
              scale={1.45}
              flipX
              mood="genius"
              isTalking={speaker === "tio"}
              holdingPointer
            />
          </g>
        )}

        {/* SCENE 6: WARNING SHIFT */}
        {scene === "warning_shift" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#1e293b" />
            <circle cx={540} cy={880} r={340} fill="#dc2626" opacity={0.22 + 0.12 * Math.sin(frame * 0.3)} />
            <polygon points="540,560 760,960 320,960" fill="#facc15" stroke="#111827" strokeWidth={14} strokeLinejoin="round" />
            <text x={540} y={905} textAnchor="middle" fill="#111827" fontSize={220} fontWeight={900} fontFamily="system-ui">
              !
            </text>
            <StickBean id="jaka" x={320} y={1290} scale={1.2} mood="shocked" />
            <StickBean id="tio" x={760} y={1290} scale={1.2} mood="panic" flipX />
          </g>
        )}

        {/* SCENE 7: ES TEH BUBBLE TRAP & SURFACE TENSION CUTAWAY */}
        {(scene === "tea_trap" || scene === "tio_surface" || scene === "tea_trapped") && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill={scene === "tio_surface" ? "#dcfce7" : "#fef3c7"} />
            <rect x={0} y={1220} width={1080} height={700} fill="#f1f5f9" stroke="#111827" strokeWidth={8} />

            {/* Giant Spilled Es Teh Dome Bubble */}
            <g transform="translate(540, 1020)">
              <ellipse cx={0} cy={220} rx={360} ry={70} fill="rgba(180,83,9,0.28)" />
              <circle
                cx={0}
                cy={0}
                r={290 + Math.sin(frame * 0.25) * 10}
                fill="rgba(217, 119, 6, 0.72)"
                stroke="#111827"
                strokeWidth={11}
              />
              {/* Glossy Bubble Highlight */}
              <ellipse cx={-110} cy={-125} rx={65} ry={34} fill="rgba(255,255,255,0.55)" transform="rotate(-30 -110 -125)" />

              {/* Jaka Trapped Inside Flailing */}
              <StickBean
                id="jaka"
                x={Math.sin(frame * 0.2) * 22}
                y={15 + Math.cos(frame * 0.22) * 18}
                scale={1.2}
                mood="drowning"
                armsUp
                rotation={Math.sin(frame * 0.25) * 18}
              />

              {/* Tiny Air Bubbles */}
              {[0, 1, 2].map((b) => (
                <circle
                  key={b}
                  cx={-40 + b * 45}
                  cy={-110 - ((frame * 4 + b * 35) % 120)}
                  r={14 + b * 4}
                  fill="rgba(255,255,255,0.75)"
                  stroke="#111827"
                  strokeWidth={4}
                />
              ))}
            </g>

            {/* Surface Tension Diagram Badge */}
            {scene === "tio_surface" && (
              <g>
                <rect x={110} y={530} width={860} height={110} rx={24} fill="#0284c7" stroke="#111827" strokeWidth={8} />
                <text x={540} y={602} textAnchor="middle" fill="#ffffff" fontSize={38} fontWeight={900} fontFamily="system-ui">
                  TEGANGAN PERMUKAAN = LEM RAKSASA!
                </text>
                <StickBean id="tio" x={890} y={1330} scale={1.35} flipX mood="panic" isTalking={speaker === "tio"} armsUp />
              </g>
            )}
          </g>
        )}

        {/* SCENE 8: CAT GODZILLA & QUAKE */}
        {(scene === "cat_quake" || scene === "cat_godzilla") && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#450a0a" />
            <rect x={0} y={1280} width={1080} height={640} fill="#cbd5e1" stroke="#111827" strokeWidth={8} />

            {/* Comic DUG! DUG! DUG! */}
            {scene === "cat_quake" && (
              <text
                x={540}
                y={520 + Math.sin(frame * 0.8) * 18}
                textAnchor="middle"
                fill="#facc15"
                fontSize={124}
                fontWeight={900}
                stroke="#111827"
                strokeWidth={6}
                fontFamily="system-ui"
              >
                DUG! DUG!
              </text>
            )}

            {/* Giant Oren Cat (Godzilla Scale) */}
            {(() => {
              const catY =
                scene === "cat_godzilla"
                  ? interpolate(localFrame, [0, 35], [480, 120], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 580;
              return (
                <g transform={`translate(540, ${catY})`}>
                  {/* Ears */}
                  <polygon points="-340,220 -260,-90 -90,140" fill="#f97316" stroke="#111827" strokeWidth={14} />
                  <polygon points="340,220 260,-90 90,140" fill="#f97316" stroke="#111827" strokeWidth={14} />
                  {/* Massive Cat Head */}
                  <ellipse cx={0} cy={380} rx={420} ry={340} fill="#fb923c" stroke="#111827" strokeWidth={14} />
                  {/* Tabby Stripes */}
                  <rect x={-24} y={60} width={48} height={120} rx={16} fill="#c2410c" />
                  <rect x={-110} y={90} width={40} height={100} rx={16} fill="#c2410c" />
                  <rect x={70} y={90} width={40} height={100} rx={16} fill="#c2410c" />
                  {/* Glowing Giant Yellow Eyes */}
                  <ellipse cx={-155} cy={340} rx={72} ry={60} fill="#fef08a" stroke="#111827" strokeWidth={10} />
                  <ellipse cx={-155} cy={340} rx={16} ry={48} fill="#111827" />
                  <ellipse cx={155} cy={340} rx={72} ry={60} fill="#fef08a" stroke="#111827" strokeWidth={10} />
                  <ellipse cx={155} cy={340} rx={16} ry={48} fill="#111827" />
                  {/* Nose & Whiskers */}
                  <polygon points="-32,445 32,445 0,485" fill="#f43f5e" stroke="#111827" strokeWidth={8} />
                  <path d="M -210 470 L -430 440 M -210 510 L -430 530" stroke="#111827" strokeWidth={10} strokeLinecap="round" />
                  <path d="M 210 470 L 430 440 M 210 510 L 430 530" stroke="#111827" strokeWidth={10} strokeLinecap="round" />
                </g>
              );
            })()}

            {/* Tiny Terrified Characters Below */}
            <StickBean id="jaka" x={230} y={1330} scale={0.95} mood="panic" armsUp />
            <StickBean id="tio" x={450} y={1330} scale={0.95} mood="panic" armsUp />
            <StickBean id="mamat" x={760} y={1330} scale={0.95} mood="panic" isTalking={speaker === "mamat"} armsUp />
          </g>
        )}

        {/* SCENE 9: FINAL BOSS — FLYING COCKROACH */}
        {scene === "cockroach_boss" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#7f1d1d" />
            {/* Dramatic Boss Speedlines */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={540}
                y1={820}
                x2={540 + Math.cos((i * Math.PI) / 6) * 1100}
                y2={820 + Math.sin((i * Math.PI) / 6) * 1100}
                stroke="rgba(254, 202, 202, 0.22)"
                strokeWidth={18}
              />
            ))}

            {/* Boss HP Bar */}
            <rect x={140} y={120} width={800} height={46} rx={16} fill="#111827" stroke="#ffffff" strokeWidth={5} />
            <rect x={150} y={128} width={780} height={30} rx={12} fill="#ef4444" />
            <text x={540} y={102} textAnchor="middle" fill="#fde047" fontSize={36} fontWeight={900} fontFamily="system-ui">
              BOSS TERAKHIR: KECOAK TERBANG
            </text>

            {/* Giant Cockroach Spreading Wings */}
            {(() => {
              const wingOpen = interpolate(localFrame, [10, 45], [5, 52], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const flutter = Math.sin(frame * 1.1) * 12;
              return (
                <g transform={`translate(540, ${840 + Math.sin(frame * 0.25) * 16})`}>
                  {/* Left & Right Wings */}
                  <g transform={`rotate(${-(wingOpen + flutter)})`}>
                    <ellipse cx={-120} cy={40} rx={130} ry={250} fill="rgba(180, 83, 9, 0.82)" stroke="#111827" strokeWidth={10} />
                  </g>
                  <g transform={`rotate(${wingOpen + flutter})`}>
                    <ellipse cx={120} cy={40} rx={130} ry={250} fill="rgba(180, 83, 9, 0.82)" stroke="#111827" strokeWidth={10} />
                  </g>
                  {/* Cockroach Body */}
                  <ellipse cx={0} cy={40} rx={115} ry={230} fill="#451a03" stroke="#111827" strokeWidth={12} />
                  <circle cx={0} cy={-185} r={65} fill="#290f02" stroke="#111827" strokeWidth={10} />
                  {/* Glowing Red Boss Eyes */}
                  <circle cx={-26} cy={-195} r={14} fill="#ef4444" />
                  <circle cx={26} cy={-195} r={14} fill="#ef4444" />
                  {/* Long Whip Antennae */}
                  <path d="M -25 -240 Q -180 -420 -310 -340" stroke="#111827" strokeWidth={9} fill="none" />
                  <path d="M 25 -240 Q 180 -420 310 -340" stroke="#111827" strokeWidth={9} fill="none" />
                </g>
              );
            })()}
          </g>
        )}

        {/* SCENE 10: CHAOS RUN */}
        {scene === "chaos_run" && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#fed7aa" />
            <rect x={0} y={1220} width={1080} height={700} fill="#e2e8f0" stroke="#111827" strokeWidth={8} />
            {(() => {
              const runShift = interpolate(localFrame, [0, 90], [-140, 260], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <g>
                  <StickBean id="jaka" x={260 + runShift} y={1210} scale={1.25} mood="panic" isRunning armsUp />
                  <StickBean id="tio" x={520 + runShift} y={1210} scale={1.25} mood="panic" isRunning armsUp />
                  <StickBean id="mamat" x={760 + runShift} y={1210} scale={1.25} mood="panic" isRunning armsUp />
                </g>
              );
            })()}
          </g>
        )}

        {/* SCENE 11: LARAS CHILLING INSIDE PLASTIC CUP & CTA */}
        {(scene === "laras_cup" || scene === "cta") && (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill="#dcfce7" />
            <rect x={0} y={1280} width={1080} height={640} fill="#f1f5f9" stroke="#111827" strokeWidth={8} />

            {/* Giant Clear Plastic Cup (Bunker Laras) */}
            <g transform="translate(540, 1020)">
              {/* Back Rim */}
              <ellipse cx={0} cy={-310} rx={240} ry={52} fill="rgba(224,242,254,0.45)" stroke="#111827" strokeWidth={8} />
              {/* Laras Safely Scrolling Phone Inside */}
              <StickBean
                id="laras"
                x={0}
                y={100}
                scale={1.5}
                mood="deadpan"
                isTalking={speaker === "laras"}
                holdingPhone
              />
              {/* Front Translucent Cup Body */}
              <polygon
                points="-240,-310 240,-310 185,290 -185,290"
                fill="rgba(186, 230, 253, 0.36)"
                stroke="#111827"
                strokeWidth={10}
              />
              {/* Gloss Lines */}
              <line x1={-170} y1={-240} x2={-130} y2={220} stroke="rgba(255,255,255,0.75)" strokeWidth={16} strokeLinecap="round" />
              <ellipse cx={0} cy={290} rx={185} ry={34} fill="rgba(148,163,184,0.28)" stroke="#111827" strokeWidth={8} />
            </g>

            {/* Tiny Jaka & Tio still running in the far background */}
            <StickBean
              id="jaka"
              x={((frame * 12) % 1300) - 100}
              y={1310}
              scale={0.55}
              mood="panic"
              isRunning
              armsUp
            />
          </g>
        )}
      </svg>

      <CleanSubtitles segment={segment} />
    </AbsoluteFill>
  );
};
