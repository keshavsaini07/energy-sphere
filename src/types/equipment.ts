/**
 * EnergySphere v1.6 — Stage 3: Equipment Encyclopedia types.
 * Data-driven: every equipment page is rendered from an EquipmentItem record.
 */
import type { Stage3ImageKey } from "@/data/knowledge/media";

export type ValueChainSegment =
  | "upstream"
  | "midstream"
  | "refining"
  | "distribution"
  | "marketing";

export type EquipmentCategory =
  | "Well & drilling"
  | "Rotating equipment"
  | "Static & pressure equipment"
  | "Process unit"
  | "Storage & transport"
  | "Safety-critical system";

export type SchematicKey = "bop-stack" | "separator" | "floating-roof-tank" | "centrifugal-compressor";

export interface EquipmentComponent {
  name: string;
  role: string;
}

export interface OperatingParameter {
  label: string;
  value: string;
}

export interface FailureMode {
  mode: string;
  effect: string;
  detection: string;
}

export interface EquipmentItem {
  slug: string;
  name: string;
  segment: ValueChainSegment;
  category: EquipmentCategory;
  /** One-line hook shown on cards. */
  tagline: string;
  /** 2–3 sentence plain-English explanation. */
  summary: string;
  image?: Stage3ImageKey;
  schematic?: SchematicKey;
  /** Ordered “how it works” steps. */
  howItWorks: string[];
  components: EquipmentComponent[];
  /** Typical values — always design-dependent; shown with a disclaimer. */
  operatingWindow: OperatingParameter[];
  failureModes: FailureMode[];
  maintenance: string[];
  safetyCritical: boolean;
  safetyNotes: string[];
  business: {
    role: string;
    costDrivers: string[];
    downtimeImpact: string;
  };
  digital: {
    sensors: string[];
    useCases: string[];
  };
  standards?: string[];
  relatedSlugs: string[];
}

/** Fields an equipment card needs. Full EquipmentItem records satisfy it. */
export type EquipmentCardData = Pick<EquipmentItem, "slug" | "name" | "segment" | "category" | "tagline" | "image" | "safetyCritical">;

/** Lightweight record sent to the client-side explorer (keeps the RSC payload small). */
export interface EquipmentSummary extends EquipmentCardData {
  /** Pre-lowercased text used for search. */
  searchText: string;
}
