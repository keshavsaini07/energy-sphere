import type { ComponentType } from "react";
import type { SchematicKey } from "@/types/equipment";
import { DiagramFrame } from "@/components/knowledge/DiagramFrame";
import { BopStackSchematic } from "./BopStackSchematic";
import { SeparatorSchematic } from "./SeparatorSchematic";
import { FloatingRoofTankSchematic } from "./FloatingRoofTankSchematic";
import { CentrifugalCompressorSchematic } from "./CentrifugalCompressorSchematic";

const registry: Record<SchematicKey, { title: string; caption: string; Component: ComponentType; minWidth: number }> = {
  "bop-stack": { title: "BOP stack — simplified", caption: "Barriers close from the top down: annular first, rams next, blind-shear as last resort.", Component: BopStackSchematic, minWidth: 600 },
  separator: { title: "Three-phase separator — simplified", caption: "Gravity does the work: gas rises, water sinks, oil spills over the weir.", Component: SeparatorSchematic, minWidth: 620 },
  "floating-roof-tank": { title: "External floating-roof tank — simplified", caption: "The roof rides on the product, so there is almost no vapour space.", Component: FloatingRoofTankSchematic, minWidth: 620 },
  "centrifugal-compressor": { title: "Compressor train — simplified", caption: "The anti-surge loop recycles gas so the machine never runs below its stable flow.", Component: CentrifugalCompressorSchematic, minWidth: 660 },
};

export function SchematicRenderer({ schematic }: { schematic: SchematicKey }) {
  const entry = registry[schematic];
  const { Component } = entry;
  return (
    <DiagramFrame title={entry.title} caption={entry.caption} minWidth={entry.minWidth}>
      <Component />
    </DiagramFrame>
  );
}
