import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { BackgroundMusic } from "./components/BackgroundMusic";
import { SceneHook } from "./scenes/SceneHook";
import { SceneSchedule } from "./scenes/SceneSchedule";
import { SceneWaAuto } from "./scenes/SceneWaAuto";
import { SceneDoctorUnavailable } from "./scenes/SceneDoctorUnavailable";
import { SceneCta } from "./scenes/SceneCta";

export type KabariPromoProps = {
  readonly clinicName: string;
  readonly demoUrl: string;
};

// Total duration = 180 + 210 + 225 + 235 + 190 - (4 * 20) = 960 frames (32.0s @ 30fps)
export const KabariPromoVideo: React.FC<KabariPromoProps> = ({
  clinicName,
  demoUrl,
}) => {
  return (
    <>
      <BackgroundMusic />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook Masalah Klinik" durationInFrames={180}>
          <SceneHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence name="Layar Jadwal Rapi" durationInFrames={210}>
          <SceneSchedule clinicName={clinicName} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence name="Pengingat WA Otomatis" durationInFrames={225}>
          <SceneWaAuto clinicName={clinicName} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence name="Dokter Berhalangan 1 Klik" durationInFrames={235}>
          <SceneDoctorUnavailable />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence name="Penutup & CTA" durationInFrames={190}>
          <SceneCta demoUrl={demoUrl} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
