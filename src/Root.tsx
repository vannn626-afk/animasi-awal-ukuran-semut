import React from "react";
import { Composition } from "remotion";
import { AntSizeEpisode } from "./AntSizeEpisode";
import { TOTAL_FRAMES, VIDEO_FPS } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MengecilSemut"
      component={AntSizeEpisode}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={1080}
      height={1920}
    />
  );
};
