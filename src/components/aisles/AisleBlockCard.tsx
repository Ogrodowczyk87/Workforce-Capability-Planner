import type { AisleBlock } from "../../types/planner";
import { AisleBlockRow } from "./AisleBlockRow";

interface Props {
  title: AisleBlock["section"];
  blocks: AisleBlock[];
  onToggle: (blockId: string, isOpen: boolean) => void;
}

export const AisleBlockCard = ({ title, blocks, onToggle }: Props) => (
  <div className="rounded-lg border border-line bg-panel p-3">
    <h3 className="mb-3 text-sm font-semibold text-ink">{title}</h3>
    <div className="mb-2 grid grid-cols-[70px_1fr_1fr_1fr_56px] gap-2 px-2 text-xs font-semibold uppercase text-slate-500">
      <span>Block</span>
      <span>Total</span>
      <span>C1</span>
      <span>C2</span>
      <span>Open</span>
    </div>
    <div className="grid gap-2">
      {blocks.map((block) => <AisleBlockRow block={block} key={block.id} onToggle={onToggle} />)}
    </div>
  </div>
);
