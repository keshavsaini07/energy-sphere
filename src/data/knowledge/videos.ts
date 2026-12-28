import type { VideoItem, VideoTopic } from "@/types/impact";

/**
 * Curated videos from official publisher channels (verified December 2026).
 * Embedded privacy-friendly via youtube-nocookie.com, loaded only on click.
 */
export const videos: VideoItem[] = [
  {
    id: "FCVCOWejlag",
    title: "Deepwater Horizon Blowout Animation",
    publisher: "U.S. Chemical Safety Board (USCSB)",
    duration: "11:25",
    topic: "upstream",
    summary: "Explains offshore drilling, drilling mud, kicks and the blowout preventer, then shows why the BOP failed to seal the Macondo well in 2010.",
    watchFor: ["How drilling mud holds back formation pressure", "The role of each BOP element", "Why the blind-shear rams could not seal"],
    equipmentSlugs: ["blowout-preventer", "drilling-rig"],
  },
  {
    id: "Gap_IhBIrGI",
    title: "How are pipelines constructed?",
    publisher: "Kinder Morgan",
    duration: "Animated short",
    topic: "midstream",
    summary: "Animated walk-through of pipeline construction — surveying, clearing, welding, x-ray inspection, hydrostatic testing and restoration.",
    watchFor: ["Weld inspection by x-ray", "Hydrostatic pressure testing", "Right-of-way restoration"],
    equipmentSlugs: ["pipeline-pigging"],
  },
  {
    id: "XjXN5r5xdAg",
    title: "Liquefied Natural Gas (LNG) process explained | From extraction to delivery",
    publisher: "Shell",
    duration: "12:30",
    topic: "midstream",
    summary: "Follows LNG from gas extraction through liquefaction, shipping, trading and regasification to the end customer.",
    watchFor: ["Liquefaction at about −162 °C", "Why trading sits in the value chain", "Regasification at the import terminal"],
    equipmentSlugs: ["lng-liquefaction-train", "centrifugal-compressor"],
  },
  {
    id: "PyYbeKpqxjk",
    title: "How Refining Works: From Crude to Fuel",
    publisher: "Shell Historical Film Archive",
    duration: "12:52",
    topic: "refining",
    summary: "An archive film (1989) explaining crude types, fractional distillation, vacuum distillation and why chemical conversion is needed.",
    watchFor: ["How the distillation column separates fractions", "Why residue goes to vacuum distillation", "Why conversion units exist"],
    equipmentSlugs: ["crude-distillation-column", "fired-heater", "fcc-unit"],
  },
  {
    id: "goSEyGNfiPM",
    title: "Updated BP Texas City Animation",
    publisher: "U.S. Chemical Safety Board (USCSB)",
    duration: "11:05",
    topic: "safety",
    summary: "Animation of the 2005 Texas City refinery explosion: tower overfill during start-up, the blowdown drum release and the vapour-cloud explosion.",
    watchFor: ["Misleading level indication", "Shift-handover gaps", "Why trailer siting mattered"],
    equipmentSlugs: ["crude-distillation-column", "flare-system"],
  },
  {
    id: "XuJtdQOU_Z4",
    title: "CSB Safety Video: Anatomy of a Disaster",
    publisher: "U.S. Chemical Safety Board (USCSB)",
    duration: "55:34",
    topic: "safety",
    summary: "Full documentary on the Texas City investigation — technical failures, safety culture, fatigue and regulatory lessons.",
    watchFor: ["Organisational and cultural causes", "Human factors and fatigue", "Recommendations for process safety"],
    equipmentSlugs: [],
  },
];

export const videoTopics: { id: VideoTopic; label: string }[] = [
  { id: "upstream", label: "Upstream" },
  { id: "midstream", label: "Midstream" },
  { id: "refining", label: "Refining" },
  { id: "safety", label: "Safety" },
];

export function getVideosForEquipment(slug: string): VideoItem[] {
  return videos.filter((v) => v.equipmentSlugs.includes(slug));
}

export function getVideosByTopic(topic: VideoTopic): VideoItem[] {
  return videos.filter((v) => v.topic === topic);
}
