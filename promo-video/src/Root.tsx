import React from "react";
import { Composition, Folder } from "remotion";
import { TemuPromoVideo } from "./TemuPromoVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Temu-Promo">
      <Composition
        id="TemuPromo-Portrait"
        component={TemuPromoVideo}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          clinicName: "Klinik Gigi Senyum Sehat",
          demoUrl: "dwifuady.github.io/temu",
        }}
      />
      <Composition
        id="TemuPromo-Landscape"
        component={TemuPromoVideo}
        durationInFrames={540}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          clinicName: "Klinik Gigi Senyum Sehat",
          demoUrl: "dwifuady.github.io/temu",
        }}
      />
    </Folder>
  );
};
