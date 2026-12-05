import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { SceneHook } from "./scenes/SceneHook";
import { SceneSchedule } from "./scenes/SceneSchedule";
import { SceneWaAuto } from "./scenes/SceneWaAuto";
import { SceneDoctorUnavailable } from "./scenes/SceneDoctorUnavailable";
import { SceneCta } from "./scenes/SceneCta";

export type KabariPromoProps = {
  readonly clinicName: string;
  readonly demoUrl: string;
};

// Total duration = 105 + 120 + 125 + 130 + 120 - (4 * 15) = 540 frames (18s @ 30fps)
export const KabariPromoVideo: React.FC<KabariPromoProps> = ({
  clinicName,
  demoUrl,
}) => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook Masalah Klinik" durationInFrames={105}>
        <SceneHook />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence name="Layar Jadwal Rapi" durationInFrames={120}>
        <SceneSchedule clinicName={clinicName} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence name="Pengingat WA Otomatis" durationInFrames={125}>
        <SceneWaAuto clinicName={clinicName} />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence name="Dokter Berhalangan 1 Klik" durationInFrames={130}>
        <SceneDoctorUnavailable />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence name="Penutup & CTA" durationInFrames={120}>
        <SceneCta demoUrl={demoUrl} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
