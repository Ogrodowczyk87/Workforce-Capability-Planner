import { useState } from "react";
import type { Employee } from "../../types/employee";
import type { AllocationResult, BlockAssignment } from "../../types/planner";
import { AllocationTable } from "./AllocationTable";

interface Props {
  results: AllocationResult[];
  employees: Employee[];
  onAssignmentChange: (blockAssignment: BlockAssignment) => void;
}

export const AllocationTabs = ({ results, employees, onAssignmentChange }: Props) => {
  const [activeCycle, setActiveCycle] = useState(results[0]?.cycleId ?? "cycle1");
  const result = results.find((candidate) => candidate.cycleId === activeCycle) ?? results[0];

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {results.map((candidate) => (
          <button
            key={candidate.cycleId}
            className={`focus-ring rounded-md px-4 py-2 text-sm font-semibold ${candidate.cycleId === activeCycle ? "bg-ink text-white" : "border border-line bg-white text-ink"}`}
            onClick={() => setActiveCycle(candidate.cycleId)}
          >
            {candidate.cycleLabel}
          </button>
        ))}
      </div>
      {result && <AllocationTable result={result} employees={employees} onAssignmentChange={onAssignmentChange} />}
    </div>
  );
};
