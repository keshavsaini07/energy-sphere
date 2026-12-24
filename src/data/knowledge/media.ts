/**
 * Stage 3 image registry (kept separate from src/data/media.ts so this
 * stage can be dropped in without editing earlier files).
 * All images are AI-generated illustrations created with Microsoft Copilot.
 */
export const stage3Images = {
  "drilling-rig-floor": {
    src: "/images/stage3/drilling-rig-floor.webp",
    alt: "Drilling crew handling drill pipe on an offshore rig floor at sunrise",
  },
  "fpso-offshore": {
    src: "/images/stage3/fpso-offshore.webp",
    alt: "FPSO vessel with processing modules and a shuttle tanker approaching",
  },
  "compressor-station": {
    src: "/images/stage3/compressor-station.webp",
    alt: "Engineer inspecting centrifugal gas compressor trains inside a compressor hall",
  },
  "refinery-flare-dusk": {
    src: "/images/stage3/refinery-flare-dusk.webp",
    alt: "Refinery distillation columns lit at dusk with a flare stack burning",
  },
  "permit-to-work": {
    src: "/images/stage3/permit-to-work.webp",
    alt: "Two plant workers in PPE reviewing a permit beside a locked-out valve",
  },
  "low-carbon-hub": {
    src: "/images/stage3/low-carbon-hub.webp",
    alt: "Carbon capture columns beside an electrolyser building with solar and wind",
  },
} as const;

export type Stage3ImageKey = keyof typeof stage3Images;

export const IMAGE_WIDTH = 1536;
export const IMAGE_HEIGHT = 1024;
