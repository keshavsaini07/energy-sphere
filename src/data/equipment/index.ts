import type { EquipmentCategory, EquipmentItem, ValueChainSegment } from "@/types/equipment";
import { upstreamEquipment } from "./upstream";
import { midstreamEquipment } from "./midstream";
import { downstreamEquipment } from "./downstream";

export const equipment: EquipmentItem[] = [
  ...upstreamEquipment,
  ...midstreamEquipment,
  ...downstreamEquipment,
];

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
