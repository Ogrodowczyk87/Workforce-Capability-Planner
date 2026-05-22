import type { Employee } from "../../types/employee";
import type { AllocationResult, BlockAssignment } from "../../types/planner";
import { formatNumber, formatRate } from "../../utils/formatters";
import { ManualOverrideDropdown } from "./ManualOverrideDropdown";
import { WarningBadge } from "./WarningBadge";

interface Props {
  result: AllocationResult;
  employees: Employee[];
  onAssignmentChange: (blockAssignment: BlockAssignment) => void;
}

export const AllocationTable = ({ result, employees, onAssignmentChange }: Props) => (
  <div className="grid gap-6">
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase text-slate-600">
          <tr>
            {["Employee", "Assigned blocks", "Volume", "Rate", "Warning"].map((header) => (
              <th className="px-3 py-2 font-semibold" key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {result.employeeAllocations.map((allocation) => (
            <tr key={allocation.employee.id}>
              <td className="px-3 py-2 font-medium">{allocation.employee.firstName} {allocation.employee.lastName}</td>
              <td className="max-w-xl px-3 py-2">{allocation.blocks.join(", ")}</td>
              <td className="px-3 py-2">{formatNumber(allocation.assignedVolume)}</td>
              <td className="px-3 py-2">{formatRate(allocation.rate)}</td>
              <td className="px-3 py-2"><WarningBadge warning={allocation.warning} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase text-slate-600">
          <tr>
            {["Block", "Output", "Volume", "Manual override"].map((header) => (
              <th className="px-3 py-2 font-semibold" key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {result.blockAssignments.map((block) => (
            <tr key={block.blockId}>
              <td className="px-3 py-2 font-medium">{block.blockName}</td>
              <td className="px-3 py-2">
                {block.assignments.map((assignment) => `${assignment.employeeName} ${assignment.percentage}%`).join(" + ")}
              </td>
              <td className="px-3 py-2">{formatNumber(block.blockVolume)}</td>
              <td className="flex flex-wrap gap-2 px-3 py-2">
                {block.assignments.map((assignment, index) => (
                  <ManualOverrideDropdown
                    key={`${block.blockId}-${index}`}
                    assignment={assignment}
                    employees={employees}
                    onChange={(updated) => {
                      const assignments = [...block.assignments];
                      assignments[index] = updated;
                      onAssignmentChange({ ...block, assignments });
                    }}
                  />
                ))}
              </td>
            </tr>
          ))}
          {result.blockAssignments.length === 0 && (
            <tr><td className="px-3 py-6 text-center text-slate-500" colSpan={4}>No open workload for this cycle.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);
