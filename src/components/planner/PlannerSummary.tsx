import type { Employee } from "../../types/employee";
import type { AisleBlock, AllocationResult, CyclePlan } from "../../types/planner";
import { TARGET_RATE } from "../../lib/planner/constants";
import { isStowTrainedAvailable } from "../../lib/planner/validation";
import { formatNumber } from "../../utils/formatters";

interface Props {
  blocks: AisleBlock[];
  cyclePlans: CyclePlan[];
  employees: Employee[];
  allocations: AllocationResult[];
}

export const PlannerSummary = ({ blocks, cyclePlans, employees, allocations }: Props) => {
  const totalVolume = blocks.filter((block) => block.isOpen).reduce((total, block) => total + block.totalVolume, 0);
  const warnings = allocations.flatMap((allocation) => allocation.warnings);
  const unfilledBlocks = allocations.flatMap((allocation) =>
    allocation.blockAssignments.filter((block) => block.assignments.some((assignment) => assignment.employeeId === null)),
  );

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <SummaryTile label="Total volume" value={formatNumber(totalVolume)} />
      {cyclePlans.map((plan) => (
        <SummaryTile key={plan.cycleId} label={`${plan.label} required stowers`} value={formatNumber(plan.requiredStowers, 1)} detail={`${formatNumber(plan.volume)} packages / ${plan.hours} hours`} />
      ))}
      <SummaryTile label="Target rate" value={`${TARGET_RATE} pph`} detail="Acceptable 390-410" />
      <SummaryTile label="Available stow-trained" value={formatNumber(employees.filter(isStowTrainedAvailable).length)} />
      <SummaryTile label="Open aisle blocks" value={formatNumber(blocks.filter((block) => block.isOpen).length)} />
      <SummaryTile label="Unfilled blocks" value={formatNumber(unfilledBlocks.length)} />
      <div className="rounded-md border border-line bg-panel p-3 md:col-span-2 xl:col-span-4">
        <p className="text-xs font-medium uppercase text-slate-500">Warnings</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {warnings.length === 0 ? <span className="text-sm text-slate-600">No allocation warnings.</span> : warnings.map((warning) => (
            <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800" key={warning.id}>{warning.message}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const SummaryTile = ({ label, value, detail }: { label: string; value: string; detail?: string }) => (
  <div className="rounded-md border border-line bg-panel p-3">
    <p className="text-xs font-medium uppercase text-slate-500">{label}</p>
    <p className="mt-1 text-xl font-semibold text-ink">{value}</p>
    {detail && <p className="mt-1 text-xs text-slate-600">{detail}</p>}
  </div>
);
