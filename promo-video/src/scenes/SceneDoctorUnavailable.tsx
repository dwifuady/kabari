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
import { AlertTriangleIcon, CheckCircleIcon } from "../components/BrandIcon";

const PATIENTS = [
  { name: "Budi Santoso", time: "10:00", doneAt: 86 },
  { name: "Ayu Lestari", time: "11:00", doneAt: 104 },
  { name: "Dimas Pratama", time: "13:30", doneAt: 122 },
  { name: "Nadia Kusuma", time: "15:00", doneAt: 140 },
];

export const SceneDoctorUnavailable: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const allDone = frame >= 150;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background:
          "linear-gradient(155deg, #FFFBEB 0%, #F5F5F7 50%, #F0F9FF 100%)",
        padding: isPortrait ? "120px 82px" : "88px 110px",
        display: "flex",
        flexDirection: isPortrait ? "column" : "row",
        alignItems: "center",
        justifyContent: isPortrait ? "center" : "space-between",
        gap: isPortrait ? 52 : 74,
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
          name="Killer feature badge"
          style={{
            alignSelf: "flex-start",
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "#FEF3C7",
            borderRadius: 999,
            padding: "14px 26px",
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <AlertTriangleIcon size={28} color="#D97706" />
          <span
            style={{
              fontSize: isPortrait ? 30 : 26,
              fontWeight: 700,
              color: "#92400E",
            }}
          >
            Fitur Andalan Admin
          </span>
        </Interactive.Div>

        <Interactive.Div
          name="Doctor unavailable headline"
          style={{
            fontSize: isPortrait ? 86 : 84,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: "#1D1D1F",
            opacity: interpolate(frame, [6, 20], [0, 1], {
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
          Dokter batal?
          <br />
          <span style={{ color: "#0A7EA4" }}>1 klik beres.</span>
        </Interactive.Div>

        <Interactive.Div
          name="Doctor unavailable subtitle"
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
          Kabari semua pasien terdampak sekaligus via WA. Tidak ada lagi pasien kecewa telanjur
          datang.
        </Interactive.Div>
      </div>

      {/* Right / Bottom Modal Sheet Demo */}
      <Interactive.Div
        name="Doctor unavailable sheet card"
        style={{
          flex: isPortrait ? "0 0 auto" : 1,
          width: "100%",
          backgroundColor: "#FFFFFF",
          borderRadius: 38,
          border: "2px solid rgba(0,0,0,0.07)",
          boxShadow: "0 30px 75px rgba(15, 23, 42, 0.13)",
          padding: isPortrait ? 38 : 34,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          opacity: interpolate(frame, [8, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [8, 30], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid rgba(0,0,0,0.06)",
            paddingBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 18,
                backgroundColor: "#FEF3C7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AlertTriangleIcon size={34} color="#D97706" />
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 700, color: "#1D1D1F" }}>
                Kabari Pasien drg. Rina
              </div>
              <div style={{ fontSize: 22, color: "#6E6E73" }}>
                Mendadak berhalangan · Tawarkan pindah besok
              </div>
            </div>
          </div>
        </div>

        {/* 4 affected patient items */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
            gap: 16,
          }}
        >
          {PATIENTS.map((patient) => {
            const sent = frame >= patient.doneAt;
            return (
              <div
                key={patient.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 22px",
                  borderRadius: 20,
                  backgroundColor: sent ? "#F0FDF4" : "#F8FAFC",
                  border: sent
                    ? "2px solid rgba(22, 163, 74, 0.35)"
                    : "2px solid rgba(0, 0, 0, 0.06)",
                }}
              >
                <div>
                  <div style={{ fontSize: 25, fontWeight: 700, color: "#1D1D1F" }}>
                    {patient.name}
                  </div>
                  <div style={{ fontSize: 20, color: "#6E6E73", marginTop: 2 }}>
                    Jadwal {patient.time} WIB
                  </div>
                </div>
                {sent ? (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      color: "#15803D",
                      fontSize: 20,
                      fontWeight: 700,
                    }}
                  >
                    <CheckCircleIcon size={28} color="#16A34A" />
                    <span>Terkirim</span>
                  </div>
                ) : (
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      color: "#6E6E73",
                    }}
                  >
                    Siap kirim
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button -> Success Banner */}
        <Interactive.Div
          name="Batch send CTA button"
          style={{
            borderRadius: 22,
            padding: "24px 30px",
            backgroundColor: allDone ? "#DCFCE7" : "#16A34A",
            color: allDone ? "#166534" : "#FFFFFF",
            fontSize: 30,
            fontWeight: 700,
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            scale: interpolate(frame, [66, 74, 82], [1, 0.95, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              output: "perceptual-scale",
            }),
          }}
        >
          {allDone && <CheckCircleIcon size={34} color="#16A34A" />}
          <span>
            {allDone
              ? "4 pasien berhasil dikabari via WA!"
              : frame >= 74
                ? "Mengirim pengingat WA..."
                : "Kabari 4 Pasien via WA"}
          </span>
        </Interactive.Div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
