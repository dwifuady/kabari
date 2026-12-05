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
  readonly clinicName: string;
};

export const SceneSchedule: React.FC<Props> = ({ clinicName }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        background: "linear-gradient(160deg, #FFFFFF 0%, #F2F6F9 100%)",
        padding: isPortrait ? "115px 80px" : "88px 110px",
        display: "flex",
        flexDirection: isPortrait ? "column" : "row",
        alignItems: "center",
        justifyContent: isPortrait ? "center" : "space-between",
        gap: isPortrait ? 52 : 72,
      }}
    >
      {/* Left / Top copy */}
      <div
        style={{
          flex: isPortrait ? "0 0 auto" : "0 0 42%",
          width: isPortrait ? "100%" : undefined,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Interactive.Div
          name="Brand lockup"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [0, 18], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          <KabariLogoIcon size={isPortrait ? 68 : 64} />
          <div>
            <div
              style={{
                fontSize: isPortrait ? 42 : 38,
                fontWeight: 700,
                color: "#1D1D1F",
                letterSpacing: "-0.02em",
              }}
            >
              Kabari
            </div>
            <div style={{ fontSize: isPortrait ? 28 : 24, color: "#0A7EA4", fontWeight: 600 }}>
              Asisten Jadwal &amp; WA Klinik
            </div>
          </div>
        </Interactive.Div>

        <Interactive.Div
          name="Schedule headline"
          style={{
            fontSize: isPortrait ? 86 : 82,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: "#1D1D1F",
            opacity: interpolate(frame, [8, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [8, 28], ["0px 34px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          1 layar rapi.
          <br />
          <span style={{ color: "#0A7EA4" }}>Langsung paham.</span>
        </Interactive.Div>

        <Interactive.Div
          name="Schedule subtitle"
          style={{
            fontSize: isPortrait ? 40 : 34,
            lineHeight: 1.35,
            color: "#6E6E73",
            opacity: interpolate(frame, [16, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Tanpa menu rumit. Lihat pasien hari ini per dokter, langsung di HP maupun laptop.
        </Interactive.Div>
      </div>

      {/* Right / Bottom UI Device Showcase */}
      <Interactive.Div
        name="Schedule device frame"
        style={{
          flex: isPortrait ? "0 0 auto" : 1,
          width: "100%",
          backgroundColor: "#F5F5F7",
          borderRadius: 42,
          border: "8px solid #1D1D1F",
          boxShadow: "0 35px 80px rgba(15, 23, 42, 0.16)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          opacity: interpolate(frame, [10, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 32], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Mockup Top Header */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            padding: isPortrait ? "28px 32px" : "24px 30px",
            borderBottom: "2px solid rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <KabariLogoIcon size={48} />
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#1D1D1F" }}>Kabari</div>
              <div style={{ fontSize: 22, color: "#6E6E73" }}>{clinicName}</div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#0A7EA4",
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 600,
              padding: "12px 24px",
              borderRadius: 16,
            }}
          >
            + Janji Baru
          </div>
        </div>

        {/* Mockup Body */}
        <div
          style={{
            padding: isPortrait ? "28px 30px" : "26px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 22,
            flex: 1,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 34, fontWeight: 700, color: "#1D1D1F" }}>Hari Ini</div>
              <div style={{ fontSize: 22, color: "#15803D", fontWeight: 600, marginTop: 4 }}>
                8 pasien · 5 terkonfirmasi · 3 dipantau
              </div>
            </div>
            <div
              style={{
                display: "flex",
                backgroundColor: "#E5E7EB",
                borderRadius: 16,
                padding: 6,
                gap: 6,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#1D1D1F",
                  fontWeight: 600,
                  fontSize: 21,
                  padding: "8px 18px",
                  borderRadius: 12,
                }}
              >
                Hari Ini
              </div>
              <div
                style={{
                  color: "#6E6E73",
                  fontWeight: 500,
                  fontSize: 21,
                  padding: "8px 18px",
                }}
              >
                Besok
              </div>
            </div>
          </div>

          {/* Doctor Card */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 26,
              border: "2px solid rgba(0,0,0,0.06)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "20px 26px",
                borderBottom: "2px solid rgba(0,0,0,0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 27, fontWeight: 700, color: "#1D1D1F" }}>
                  drg. Rina Wijaya
                </div>
                <div style={{ fontSize: 20, color: "#6E6E73" }}>Gigi Umum &amp; Anak</div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFFBEB",
                  border: "2px solid rgba(245,158,11,0.35)",
                  color: "#92400E",
                  fontSize: 20,
                  fontWeight: 600,
                  padding: "10px 18px",
                  borderRadius: 14,
                }}
              >
                Dokter berhalangan
              </div>
            </div>

            {/* Patient Row 1 */}
            <Interactive.Div
              name="Patient row 1"
              style={{
                padding: "20px 26px",
                borderBottom: "2px solid rgba(0,0,0,0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: interpolate(frame, [38, 54], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [38, 58], ["0px 24px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 200 }),
                }),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    backgroundColor: "#F5F5F7",
                    borderRadius: 14,
                    padding: "10px 16px",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#1D1D1F",
                  }}
                >
                  10:00
                </div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 600, color: "#1D1D1F" }}>
                    Budi Santoso
                  </div>
                  <div style={{ fontSize: 20, color: "#6E6E73" }}>Kontrol tambal gigi</div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#DCFCE7",
                  color: "#166534",
                  fontSize: 21,
                  fontWeight: 600,
                  padding: "8px 18px",
                  borderRadius: 999,
                }}
              >
                Terkonfirmasi
              </div>
            </Interactive.Div>

            {/* Patient Row 2 */}
            <Interactive.Div
              name="Patient row 2"
              style={{
                padding: "20px 26px",
                borderBottom: "2px solid rgba(0,0,0,0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: interpolate(frame, [66, 82], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [66, 86], ["0px 24px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 200 }),
                }),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    backgroundColor: "#F5F5F7",
                    borderRadius: 14,
                    padding: "10px 16px",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#1D1D1F",
                  }}
                >
                  11:00
                </div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 600, color: "#1D1D1F" }}>
                    Ayu Lestari
                  </div>
                  <div style={{ fontSize: 20, color: "#6E6E73" }}>Pengingat H-2 jam terkirim</div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FEF3C7",
                  color: "#92400E",
                  fontSize: 21,
                  fontWeight: 600,
                  padding: "8px 18px",
                  borderRadius: 999,
                }}
              >
                Menunggu balas
              </div>
            </Interactive.Div>

            {/* Patient Row 3 */}
            <Interactive.Div
              name="Patient row 3"
              style={{
                padding: "20px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: interpolate(frame, [94, 110], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [94, 114], ["0px 24px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 200 }),
                }),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    backgroundColor: "#F5F5F7",
                    borderRadius: 14,
                    padding: "10px 16px",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#1D1D1F",
                  }}
                >
                  13:30
                </div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 600, color: "#1D1D1F" }}>
                    Dimas Pratama
                  </div>
                  <div style={{ fontSize: 20, color: "#6E6E73" }}>Pasien balas &quot;1&quot; (Hadir)</div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#DCFCE7",
                  color: "#166534",
                  fontSize: 21,
                  fontWeight: 600,
                  padding: "8px 18px",
                  borderRadius: 999,
                }}
              >
                Terkonfirmasi
              </div>
            </Interactive.Div>
          </div>
        </div>

        {/* Mobile Bottom Tab Bar on Portrait mockup */}
        {isPortrait && (
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderTop: "2px solid rgba(0,0,0,0.07)",
              padding: "18px 28px 22px",
              display: "grid",
              gridTemplateColumns: "1fr 1.2fr 1fr",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 21, fontWeight: 700, color: "#0A7EA4" }}>Jadwal</div>
            <div
              style={{
                backgroundColor: "#0A7EA4",
                color: "#FFFFFF",
                borderRadius: 16,
                padding: "12px 18px",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              + Janji Baru
            </div>
            <div style={{ fontSize: 21, fontWeight: 500, color: "#6E6E73" }}>Pengaturan</div>
          </div>
        )}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
