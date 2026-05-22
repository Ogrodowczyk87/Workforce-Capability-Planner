import type { ParsedSortZone } from "../../types/planner";

export const parseSortZone = (sortZone: string): ParsedSortZone | null => {
  const match = sortZone.trim().toUpperCase().match(/^([AB])\s*0*(\d{1,2})[-\s]/);
  if (!match) {
    return null;
  }

  const area = match[1] as "A" | "B";
  const aisleNumber = Number(match[2]);
  if (aisleNumber < 1 || aisleNumber > 52) {
    return null;
  }

  return {
    area,
    aisleNumber,
    aisleId: `${area}${aisleNumber}`,
  };
};
