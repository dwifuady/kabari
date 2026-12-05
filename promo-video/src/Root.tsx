import React from "react";
import { Composition, Folder } from "remotion";
import { KabariPromoVideo } from "./KabariPromoVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Kabari-Promo">
      <Composition
        id="KabariPromo-Portrait"
        component={KabariPromoVideo}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          clinicName: "Klinik Gigi Senyum Sehat",
          demoUrl: "dwifuady.github.io/kabari",
        }}
      />
      <Composition
        id="KabariPromo-Landscape"
        component={KabariPromoVideo}
        durationInFrames={540}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          clinicName: "Klinik Gigi Senyum Sehat",
          demoUrl: "dwifuady.github.io/kabari",
        }}
      />
    </Folder>
  );
};
