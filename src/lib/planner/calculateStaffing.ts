import type { AisleBlock, CyclePlan } from "../../types/planner";
import { CYCLE_1_HOURS, CYCLE_2_HOURS, TARGET_RATE } from "./constants";

export const createCyclePlans = (blocks: AisleBlock[]): CyclePlan[] => {
  const openBlocks = blocks.filter((block) => block.isOpen);
  const cycle1Volume = openBlocks.reduce((total, block) => total + block.cycle1Volume, 0);
  const cycle2Volume = openBlocks.reduce((total, block) => total + block.cycle2Volume, 0);

  return [
    {
      cycleId: "cycle1",
      label: "Cycle 1",
      hours: CYCLE_1_HOURS,
      volume: cycle1Volume,
      requiredStowers: cycle1Volume / CYCLE_1_HOURS / TARGET_RATE,
    },
    {
      cycleId: "cycle2",
      label: "Cycle 2",
      hours: CYCLE_2_HOURS,
      volume: cycle2Volume,
      requiredStowers: cycle2Volume / CYCLE_2_HOURS / TARGET_RATE,
    },
  ];
};
