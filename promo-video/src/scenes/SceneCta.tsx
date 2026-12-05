import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_FAMILY } from "../fonts";
import { KabariLogoIcon } from "../components/BrandIcon";

type Props = {
  readonly demoUrl: string;
};

export const SceneCta: React.FC<Props> = ({ demoUrl }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background:
          "linear-gradient(155deg, #075985 0%, #0A7EA4 55%, #0F766E 100%)",
        padding: isPortrait ? "140px 84px" : "100px 120px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: isPortrait ? 38 : 30,
      }}
    >
      <Interactive.Div
        name="Closing logo"
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 42,
          padding: 22,
          boxShadow: "0 28px 70px rgba(0, 0, 0, 0.25)",
          opacity: interpolate(frame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 22], [0.72, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 160 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <KabariLogoIcon size={isPortrait ? 124 : 112} />
      </Interactive.Div>

      <Interactive.Div
        name="Closing brand title"
        style={{
          fontSize: isPortrait ? 104 : 108,
          fontWeight: 700,
          color: "#FFFFFF",
          letterSpacing: "-0.04em",
          lineHeight: 1.02,
          opacity: interpolate(frame, [10, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [10, 28], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
          }),
        }}
      >
        Kabari
      </Interactive.Div>

      <Interactive.Div
        name="Closing tagline"
        style={{
          fontSize: isPortrait ? 48 : 44,
          fontWeight: 500,
          color: "rgba(255, 255, 255, 0.9)",
          lineHeight: 1.3,
          maxWidth: isPortrait ? 860 : 1100,
          opacity: interpolate(frame, [18, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Jadwal rapi. Pasien tenang.
        <br />
        Admin klinik tak lagi kewalahan.
      </Interactive.Div>

      {/* Feature chips */}
      <Interactive.Div
        name="Closing chips"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 18,
          marginTop: 6,
          opacity: interpolate(frame, [26, 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            border: "2px solid rgba(255, 255, 255, 0.28)",
            borderRadius: 999,
            padding: "14px 28px",
            fontSize: isPortrait ? 30 : 26,
            fontWeight: 600,
            color: "#FFFFFF",
          }}
        >
          Nyaman di HP &amp; Laptop
        </div>
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            border: "2px solid rgba(255, 255, 255, 0.28)",
            borderRadius: 999,
            padding: "14px 28px",
            fontSize: isPortrait ? 30 : 26,
            fontWeight: 600,
            color: "#FFFFFF",
          }}
        >
          Coba Demo Gratis
        </div>
      </Interactive.Div>

      {/* Live Demo URL Pill */}
      <Interactive.Div
        name="Demo URL pill"
        style={{
          marginTop: 14,
          backgroundColor: "#FFFFFF",
          color: "#0A7EA4",
          borderRadius: 24,
          padding: isPortrait ? "22px 44px" : "20px 44px",
          fontSize: isPortrait ? 38 : 34,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.2)",
          opacity: interpolate(frame, [34, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [34, 52], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 180 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {demoUrl}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
