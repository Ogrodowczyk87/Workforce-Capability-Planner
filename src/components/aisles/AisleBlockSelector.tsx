import type { AisleBlock } from "../../types/planner";
import { AisleBlockCard } from "./AisleBlockCard";

interface Props {
  blocks: AisleBlock[];
  onToggle: (blockId: string, isOpen: boolean) => void;
}

const sections: AisleBlock["section"][] = ["A 1-28", "A 29-52", "B 1-26", "B 27-52"];

export const AisleBlockSelector = ({ blocks, onToggle }: Props) => (
  <div className="grid gap-4 xl:grid-cols-2">
    {sections.map((section) => (
      <AisleBlockCard
        key={section}
        title={section}
        blocks={blocks.filter((block) => block.section === section)}
        onToggle={onToggle}
      />
    ))}
  </div>
);
