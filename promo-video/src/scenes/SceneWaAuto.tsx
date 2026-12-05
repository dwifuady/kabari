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
import { CheckCircleIcon, WhatsAppBubbleIcon } from "../components/BrandIcon";

type Props = {
  readonly clinicName: string;
};

export const SceneWaAuto: React.FC<Props> = ({ clinicName }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const isConfirmed = frame >= 118;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background:
          "linear-gradient(155deg, #F0FDF4 0%, #F5F5F7 52%, #FFFFFF 100%)",
        padding: isPortrait ? "120px 82px" : "88px 110px",
        display: "flex",
        flexDirection: isPortrait ? "column" : "row",
        alignItems: "center",
        justifyContent: isPortrait ? "center" : "space-between",
        gap: isPortrait ? 52 : 76,
      }}
    >
      {/* Left / Top copy */}
      <div
        style={{
          flex: isPortrait ? "0 0 auto" : "0 0 43%",
          width: isPortrait ? "100%" : undefined,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Interactive.Div
          name="WA feature badge"
          style={{
            alignSelf: "flex-start",
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "#DCFCE7",
            borderRadius: 999,
            padding: "14px 26px",
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <WhatsAppBubbleIcon size={28} color="#15803D" />
          <span
            style={{
              fontSize: isPortrait ? 30 : 26,
              fontWeight: 700,
              color: "#166534",
            }}
          >
            Otomatis H-1 &amp; H-2 jam
          </span>
        </Interactive.Div>

        <Interactive.Div
          name="WA headline"
          style={{
            fontSize: isPortrait ? 86 : 84,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: "#1D1D1F",
            opacity: interpolate(frame, [6, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [6, 26], ["0px 34px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          Pengingat WA
          <br />
          <span style={{ color: "#16A34A" }}>jalan sendiri.</span>
        </Interactive.Div>

        <Interactive.Div
          name="WA subtitle"
          style={{
            fontSize: isPortrait ? 40 : 34,
            lineHeight: 1.35,
            color: "#6E6E73",
            opacity: interpolate(frame, [14, 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Pasien cukup balas <strong style={{ color: "#1D1D1F" }}>&quot;1&quot;</strong> di
          WhatsApp — status di jadwal klinik langsung terkonfirmasi.
        </Interactive.Div>
      </div>

      {/* Right / Bottom interactive WA + Live status card */}
      <div
        style={{
          flex: isPortrait ? "0 0 auto" : 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {/* WhatsApp Chat Showcase */}
        <Interactive.Div
          name="WhatsApp conversation card"
          style={{
            backgroundColor: "#EFEAE2",
            borderRadius: 36,
            padding: isPortrait ? 34 : 30,
            border: "2px solid rgba(0,0,0,0.06)",
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 22,
            opacity: interpolate(frame, [8, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [8, 28], [0.94, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
              output: "perceptual-scale",
            }),
          }}
        >
          {/* Outgoing reminder from clinic */}
          <Interactive.Div
            name="Clinic WA bubble"
            style={{
              alignSelf: "flex-end",
              maxWidth: "90%",
              backgroundColor: "#DCF8C6",
              borderRadius: "26px 6px 26px 26px",
              padding: "24px 28px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
              opacity: interpolate(frame, [14, 28], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(frame, [14, 30], ["0px 24px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 200 }),
              }),
            }}
          >
            <div
              style={{
                fontSize: isPortrait ? 28 : 25,
                lineHeight: 1.45,
                color: "#111B21",
                fontWeight: 500,
              }}
            >
              Halo Kak Ayu, mengingatkan jadwal di <strong>{clinicName}</strong> bersama{" "}
              <strong>drg. Rina Wijaya</strong> hari ini pukul <strong>11:00</strong>.
              <br />
              <br />
              Balas <strong>1</strong> = Hadir · <strong>2</strong> = Ubah jadwal
            </div>
            <div
              style={{
                marginTop: 10,
                textAlign: "right",
                fontSize: 20,
                color: "#54656F",
              }}
            >
              09:00 · Otomatis ✓✓
            </div>
          </Interactive.Div>

          {/* Patient reply "1" */}
          <Interactive.Div
            name="Patient reply bubble"
            style={{
              alignSelf: "flex-start",
              backgroundColor: "#FFFFFF",
              borderRadius: "6px 26px 26px 26px",
              padding: "20px 30px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              opacity: interpolate(frame, [84, 98], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [84, 104], [0.78, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 140 }),
                output: "perceptual-scale",
              }),
            }}
          >
            <div
              style={{
                fontSize: isPortrait ? 38 : 34,
                fontWeight: 700,
                color: "#111B21",
              }}
            >
              1 — Siap hadir kak!
            </div>
            <div style={{ marginTop: 6, fontSize: 19, color: "#6E6E73" }}>
              Ayu Lestari · 09:02
            </div>
          </Interactive.Div>
        </Interactive.Div>

        {/* Live Temu Status Sync Card */}
        <Interactive.Div
          name="Live status sync card"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            padding: isPortrait ? "28px 32px" : "26px 32px",
            border: isConfirmed
              ? "3px solid rgba(22, 163, 74, 0.45)"
              : "3px solid rgba(217, 119, 6, 0.3)",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            scale: interpolate(frame, [116, 128, 140], [1, 1.04, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              output: "perceptual-scale",
            }),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                backgroundColor: "#F5F5F7",
                borderRadius: 18,
                padding: "14px 20px",
                fontSize: 28,
                fontWeight: 700,
                color: "#1D1D1F",
              }}
            >
              11:00
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 700, color: "#1D1D1F" }}>Ayu Lestari</div>
              <div style={{ fontSize: 22, color: "#6E6E73", marginTop: 4 }}>
                {isConfirmed
                  ? 'Pasien balas "1" · Otomatis diperbarui'
                  : "Menunggu balasan WhatsApp..."}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: isConfirmed ? "#DCFCE7" : "#FEF3C7",
              color: isConfirmed ? "#166534" : "#92400E",
              borderRadius: 999,
              padding: "14px 24px",
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            {isConfirmed && <CheckCircleIcon size={28} color="#16A34A" />}
            <span>{isConfirmed ? "Terkonfirmasi" : "Menunggu balas"}</span>
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
