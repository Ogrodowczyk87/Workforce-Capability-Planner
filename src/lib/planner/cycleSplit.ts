import type { RawDataRow } from "../../types/excel";
import { CYCLE_1_HOURS, TOTAL_CYCLE_HOURS } from "./constants";

export interface CycleVolumes {
  cycle1Volume: number;
  cycle2Volume: number;
}

export const splitCycleVolume = (row: RawDataRow): CycleVolumes => {
  const hasCycleColumns =
    typeof row.cycle1PackageCount === "number" || typeof row.cycle2PackageCount === "number";

  if (hasCycleColumns) {
    const cycle1Volume = Math.round(row.cycle1PackageCount ?? 0);
    const cycle2Volume = Math.max(0, Math.round(row.cycle2PackageCount ?? row.plannedPackageCount - cycle1Volume));
    return { cycle1Volume, cycle2Volume };
  }

  const rawCycle1 = row.plannedPackageCount * (CYCLE_1_HOURS / TOTAL_CYCLE_HOURS);
  const cycle1Volume = Math.round(rawCycle1);
  const cycle2Volume = Math.max(0, Math.round(row.plannedPackageCount - cycle1Volume));
  return { cycle1Volume, cycle2Volume };
};
