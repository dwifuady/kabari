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
import { AlertTriangleIcon } from "../components/BrandIcon";

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background:
          "linear-gradient(145deg, #F5F5F7 0%, #EAF4F8 55%, #F8FAFC 100%)",
        padding: isPortrait ? "130px 84px" : "100px 120px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: isPortrait ? "stretch" : "center",
        gap: isPortrait ? 56 : 44,
      }}
    >
      {/* Top kicker badge */}
      <Interactive.Div
        name="Hook kicker"
        style={{
          alignSelf: isPortrait ? "flex-start" : "center",
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "#FFFBEB",
          border: "2px solid rgba(245, 158, 11, 0.35)",
          borderRadius: 999,
          padding: isPortrait ? "16px 32px" : "14px 28px",
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(
            frame,
            [0, 0.5 * fps],
            ["0px 28px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            },
          ),
        }}
      >
        <AlertTriangleIcon size={isPortrait ? 34 : 30} color="#D97706" />
        <span
          style={{
            fontSize: isPortrait ? 34 : 30,
            fontWeight: 600,
            color: "#92400E",
            letterSpacing: "-0.01em",
          }}
        >
          Masalah klasik di meja resepsionis
        </span>
      </Interactive.Div>

      {/* Main bold headline */}
      <Interactive.Div
        name="Hook headline"
        style={{
          fontSize: isPortrait ? 92 : 96,
          fontWeight: 700,
          lineHeight: 1.06,
          letterSpacing: "-0.035em",
          color: "#1D1D1F",
          textAlign: isPortrait ? "left" : "center",
          maxWidth: isPortrait ? "100%" : 1380,
          opacity: interpolate(frame, [6, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [6, 26], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
          }),
        }}
      >
        Atur jadwal klinik,
        <br />
        <span style={{ color: "#0A7EA4" }}>jangan lagi ribet.</span>
      </Interactive.Div>

      {/* 3 crisp pain cards */}
      <div
        style={{
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          gap: isPortrait ? 24 : 28,
          width: "100%",
          maxWidth: isPortrait ? "100%" : 1580,
          marginTop: isPortrait ? 12 : 8,
        }}
      >
        <Interactive.Div
          name="Pain card 1"
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            padding: isPortrait ? "34px 36px" : "32px 34px",
            border: "2px solid rgba(0, 0, 0, 0.06)",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
            opacity: interpolate(frame, [24, 42], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [24, 48], ["0px 44px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          <div
            style={{
              fontSize: isPortrait ? 44 : 36,
              fontWeight: 700,
              color: "#DC2626",
              letterSpacing: "-0.02em",
            }}
          >
            Pasien lupa jadwal
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: isPortrait ? 34 : 28,
              color: "#6E6E73",
              lineHeight: 1.35,
            }}
          >
            Kursi praktik kosong karena lupa diingatkan.
          </div>
        </Interactive.Div>

        <Interactive.Div
          name="Pain card 2"
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            padding: isPortrait ? "34px 36px" : "32px 34px",
            border: "2px solid rgba(0, 0, 0, 0.06)",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
            opacity: interpolate(frame, [52, 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [52, 76], ["0px 44px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          <div
            style={{
              fontSize: isPortrait ? 44 : 36,
              fontWeight: 700,
              color: "#D97706",
              letterSpacing: "-0.02em",
            }}
          >
            Admin WA satu-satu
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: isPortrait ? 34 : 28,
              color: "#6E6E73",
              lineHeight: 1.35,
            }}
          >
            Repot ketik manual sambil terima pasien datang.
          </div>
        </Interactive.Div>

        <Interactive.Div
          name="Pain card 3"
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            padding: isPortrait ? "34px 36px" : "32px 34px",
            border: "2px solid rgba(0, 0, 0, 0.06)",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
            opacity: interpolate(frame, [80, 98], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [80, 104], ["0px 44px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          <div
            style={{
              fontSize: isPortrait ? 44 : 36,
              fontWeight: 700,
              color: "#0A7EA4",
              letterSpacing: "-0.02em",
            }}
          >
            Dokter batal mendadak
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: isPortrait ? 34 : 28,
              color: "#6E6E73",
              lineHeight: 1.35,
            }}
          >
            Kecewa kalau ada pasien telanjur datang ke klinik.
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
