import type { AisleBlock } from "../../types/planner";

type LayoutSection = AisleBlock["section"];

const sectionFor = (area: "A" | "B", start: number): LayoutSection => {
  if (area === "A" && start <= 28) return "A 1-28";
  if (area === "A") return "A 29-52";
  if (start <= 26) return "B 1-26";
  return "B 27-52";
};

const createBlocks = (area: "A" | "B", start: number, end: number, orderOffset: number): AisleBlock[] => {
  const blocks: AisleBlock[] = [];
  let order = orderOffset;
  for (let aisle = start; aisle <= end; aisle += 2) {
    blocks.push({
      id: `${area}-${aisle}-${aisle + 1}`,
      area,
      startAisle: aisle,
      endAisle: aisle + 1,
      section: sectionFor(area, aisle),
      order,
      totalVolume: 0,
      cycle1Volume: 0,
      cycle2Volume: 0,
      isOpen: false,
    });
    order += 1;
  }
  return blocks;
};

export const PHYSICAL_LAYOUT: AisleBlock[] = [
  ...createBlocks("A", 1, 28, 1),
  ...createBlocks("A", 29, 52, 100),
  ...createBlocks("B", 1, 26, 200),
  ...createBlocks("B", 27, 52, 300),
];

export const getBlockName = (block: Pick<AisleBlock, "area" | "startAisle" | "endAisle">): string =>
  `${block.area} ${block.startAisle}-${block.endAisle}`;

export const findBlockForAisle = (area: "A" | "B", aisleNumber: number): AisleBlock | undefined =>
  PHYSICAL_LAYOUT.find(
    (block) =>
      block.area === area && aisleNumber >= block.startAisle && aisleNumber <= block.endAisle,
  );
