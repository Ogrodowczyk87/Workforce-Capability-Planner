import type { AisleBlock } from "../../types/planner";
import { getBlockName } from "../../lib/planner/physicalLayout";
import { formatNumber } from "../../utils/formatters";

interface Props {
  block: AisleBlock;
  onToggle: (blockId: string, isOpen: boolean) => void;
}

export const AisleBlockRow = ({ block, onToggle }: Props) => (
  <label className="grid grid-cols-[70px_1fr_1fr_1fr_56px] items-center gap-2 rounded-md border border-line bg-white px-2 py-2 text-xs">
    <span className="font-semibold text-ink">{getBlockName(block)}</span>
    <span>{formatNumber(block.totalVolume)}</span>
    <span>{formatNumber(block.cycle1Volume)}</span>
    <span>{formatNumber(block.cycle2Volume)}</span>
    <input
      type="checkbox"
      checked={block.isOpen}
      onChange={(event) => onToggle(block.id, event.target.checked)}
      className="h-4 w-4 justify-self-center rounded border-slate-300 text-cyan-600"
      aria-label={`${getBlockName(block)} open`}
    />
  </label>
);
