import type { EquipmentCategory, EquipmentItem, EquipmentSummary, ValueChainSegment } from "@/types/equipment";
import { upstreamEquipment } from "./upstream";
import { midstreamEquipment } from "./midstream";
import { downstreamEquipment } from "./downstream";

export const equipment: EquipmentItem[] = [
  ...upstreamEquipment,
  ...midstreamEquipment,
  ...downstreamEquipment,
];

/** Card-sized projection for client components. */
export function toEquipmentSummary(e: EquipmentItem): EquipmentSummary {
  return {
    slug: e.slug,
    name: e.name,
    segment: e.segment,
    category: e.category,
    tagline: e.tagline,
    image: e.image,
    safetyCritical: e.safetyCritical,
    searchText: [e.name, e.tagline, e.summary, e.category, ...e.components.map((c) => c.name)].join(" ").toLowerCase(),
  };
}

export const equipmentSummaries: EquipmentSummary[] = equipment.map(toEquipmentSummary);

export function getEquipment(slug: string): EquipmentItem | undefined {
  return equipment.find((e) => e.slug === slug);
}

export function getRelatedEquipment(item: EquipmentItem): EquipmentItem[] {
  return item.relatedSlugs
    .map((s) => getEquipment(s))
    .filter((e): e is EquipmentItem => Boolean(e));
}

export function getEquipmentBySegment(segment: ValueChainSegment): EquipmentItem[] {
  return equipment.filter((e) => e.segment === segment);
}

export const equipmentCategories: EquipmentCategory[] = Array.from(
  new Set(equipment.map((e) => e.category)),
);

export const equipmentStats = {
  total: equipment.length,
  safetyCritical: equipment.filter((e) => e.safetyCritical).length,
  categories: equipmentCategories.length,
};
