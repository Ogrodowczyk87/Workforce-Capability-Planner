import type { RawDataRow } from "../../types/excel";
import type { AisleBlock, AisleVolume } from "../../types/planner";
import { splitCycleVolume } from "./cycleSplit";
import { findBlockForAisle, PHYSICAL_LAYOUT } from "./physicalLayout";
import { parseSortZone } from "./parseSortZone";

export const groupRowsByAisle = (rows: RawDataRow[]): AisleVolume[] => {
  const aisleMap = new Map<string, AisleVolume>();

  rows.forEach((row) => {
    const parsed = parseSortZone(row.sortZone);
    if (!parsed) return;

    const existing =
      aisleMap.get(parsed.aisleId) ??
      ({
        ...parsed,
        totalVolume: 0,
        cycle1Volume: 0,
        cycle2Volume: 0,
      } satisfies AisleVolume);
    const cycleVolumes = splitCycleVolume(row);

    existing.totalVolume += row.plannedPackageCount;
    existing.cycle1Volume += cycleVolumes.cycle1Volume;
    existing.cycle2Volume += cycleVolumes.cycle2Volume;
    aisleMap.set(parsed.aisleId, existing);
  });

  return Array.from(aisleMap.values()).sort((left, right) => {
    if (left.area !== right.area) return left.area.localeCompare(right.area);
    return left.aisleNumber - right.aisleNumber;
  });
};

export const groupAislesIntoBlocks = (aisles: AisleVolume[]): AisleBlock[] => {
  const blockMap = new Map<string, AisleBlock>(
    PHYSICAL_LAYOUT.map((block) => [block.id, { ...block }]),
  );

  aisles.forEach((aisle) => {
    const block = findBlockForAisle(aisle.area, aisle.aisleNumber);
    if (!block) return;

    const existing = blockMap.get(block.id);
    if (!existing) return;

    existing.totalVolume += aisle.totalVolume;
    existing.cycle1Volume += aisle.cycle1Volume;
    existing.cycle2Volume += aisle.cycle2Volume;
    existing.isOpen = existing.totalVolume > 0;
    blockMap.set(existing.id, existing);
  });

  return Array.from(blockMap.values()).sort((left, right) => left.order - right.order);
};
