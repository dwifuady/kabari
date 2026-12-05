import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const BackgroundMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <Audio
      name="Background Music"
      src={staticFile("bgm-kabari.mp3")}
      loop
      volume={interpolate(
        frame,
        [0, 30, durationInFrames - 60, durationInFrames],
        [0, 0.5, 0.5, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )}
    />
  );
};
