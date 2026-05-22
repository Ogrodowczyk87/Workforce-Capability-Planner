import { useMemo, useState } from "react";
import type { Employee } from "../types/employee";
import type { AisleBlock, AllocationResult, BlockAssignment, CycleId } from "../types/planner";
import { groupAislesIntoBlocks, groupRowsByAisle } from "../lib/planner/groupAisles";
import { createCyclePlans } from "../lib/planner/calculateStaffing";
import { assignEmployeesToCycle } from "../lib/planner/assignEmployees";
import { CYCLE_1_HOURS, CYCLE_2_HOURS } from "../lib/planner/constants";
import { employeeTrainingWarning } from "../lib/planner/validation";
import type { RawDataRow } from "../types/excel";

const applyManualOpenState = (blocks: AisleBlock[], overrides: Record<string, boolean>): AisleBlock[] =>
  blocks.map((block) => ({
    ...block,
    isOpen: overrides[block.id] ?? block.totalVolume > 0,
  }));

const recalculateManualWarnings = (result: AllocationResult, employees: Employee[]): AllocationResult => {
  const employeeById = new Map(employees.map((employee) => [employee.id, employee]));
  return {
    ...result,
    blockAssignments: result.blockAssignments.map((block) => ({
      ...block,
      assignments: block.assignments.map((assignment) => ({
        ...assignment,
        warning: assignment.employeeId
          ? employeeTrainingWarning(employeeById.get(assignment.employeeId))
          : "No employee selected.",
      })),
    })),
  };
};

export const usePlanner = (rows: RawDataRow[], employees: Employee[]) => {
  const [openOverrides, setOpenOverrides] = useState<Record<string, boolean>>({});
  const [manualAssignments, setManualAssignments] = useState<Record<string, BlockAssignment>>({});

  const aisleVolumes = useMemo(() => groupRowsByAisle(rows), [rows]);
  const importedBlocks = useMemo(() => groupAislesIntoBlocks(aisleVolumes), [aisleVolumes]);
  const blocks = useMemo(
    () => applyManualOpenState(importedBlocks, openOverrides),
    [importedBlocks, openOverrides],
  );
  const cyclePlans = useMemo(() => createCyclePlans(blocks), [blocks]);

  const autoResults = useMemo(
    () => [
      assignEmployeesToCycle(blocks, employees, "cycle1", "Cycle 1", CYCLE_1_HOURS),
      assignEmployeesToCycle(blocks, employees, "cycle2", "Cycle 2", CYCLE_2_HOURS),
    ],
    [blocks, employees],
  );

  const allocationResults = useMemo(
    () =>
      autoResults.map((result) =>
        recalculateManualWarnings(
          {
            ...result,
            blockAssignments: result.blockAssignments.map(
              (block) => manualAssignments[`${block.cycleId}:${block.blockId}`] ?? block,
            ),
          },
          employees,
        ),
      ),
    [autoResults, employees, manualAssignments],
  );

  const setBlockOpen = (blockId: string, isOpen: boolean) => {
    setOpenOverrides((current) => ({ ...current, [blockId]: isOpen }));
  };

  const updateBlockAssignment = (cycleId: CycleId, blockAssignment: BlockAssignment) => {
    setManualAssignments((current) => ({
      ...current,
      [`${cycleId}:${blockAssignment.blockId}`]: blockAssignment,
    }));
  };

  return {
    aisleVolumes,
    blocks,
    cyclePlans,
    allocationResults,
    setBlockOpen,
    updateBlockAssignment,
  };
};
