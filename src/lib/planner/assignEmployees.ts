import type { Employee } from "../../types/employee";
import type {
  AisleBlock,
  AllocationResult,
  Assignment,
  BlockAssignment,
  CycleId,
  EmployeeAllocation,
  PlannerWarning,
} from "../../types/planner";
import { formatEmployeeName } from "../../utils/formatters";
import { MAX_RATE, MIN_RATE, TARGET_RATE } from "./constants";
import { getBlockName } from "./physicalLayout";
import { createWarning, isStowTrainedAvailable, rateWarning } from "./validation";

const blockVolumeForCycle = (block: AisleBlock, cycleId: CycleId): number =>
  cycleId === "cycle1" ? block.cycle1Volume : block.cycle2Volume;

const employeeName = (employee?: Employee): string =>
  employee ? formatEmployeeName(employee.firstName, employee.lastName) : "Unfilled";

const makeAssignment = (
  employee: Employee | undefined,
  percentage: 50 | 100,
  blockVolume: number,
): Assignment => ({
  employeeId: employee?.id ?? null,
  employeeName: employeeName(employee),
  percentage,
  assignedVolume: blockVolume * (percentage / 100),
});

const scoreDistance = (volume: number, target: number): number => Math.abs(target - volume);

const shouldSplitBlock = (currentVolume: number, blockVolume: number, target: number, maxWorkload: number): boolean => {
  if (currentVolume + blockVolume <= maxWorkload) return false;
  const withoutSplit = scoreDistance(currentVolume, target) + scoreDistance(blockVolume, target);
  const withSplit = scoreDistance(currentVolume + blockVolume / 2, target) + scoreDistance(blockVolume / 2, target);
  return withSplit < withoutSplit;
};

export const assignEmployeesToCycle = (
  blocks: AisleBlock[],
  employees: Employee[],
  cycleId: CycleId,
  cycleLabel: string,
  hours: number,
): AllocationResult => {
  const availableEmployees = employees.filter(isStowTrainedAvailable);
  const openBlocks = blocks
    .filter((block) => block.isOpen && blockVolumeForCycle(block, cycleId) > 0)
    .sort((left, right) => left.order - right.order);

  const targetWorkload = TARGET_RATE * hours;
  const maxWorkload = MAX_RATE * hours;
  const blockAssignments: BlockAssignment[] = [];
  const allocationMap = new Map<string, EmployeeAllocation>();
  const warnings: PlannerWarning[] = [];
  let employeeIndex = 0;
  let currentVolume = 0;

  const addAllocation = (employee: Employee | undefined, blockName: string, assignedVolume: number) => {
    if (!employee) return;
    const existing =
      allocationMap.get(employee.id) ??
      ({
        employee,
        blocks: [],
        assignedVolume: 0,
        rate: 0,
      } satisfies EmployeeAllocation);
    existing.blocks.push(blockName);
    existing.assignedVolume += assignedVolume;
    existing.rate = existing.assignedVolume / hours;
    allocationMap.set(employee.id, existing);
  };

  for (const block of openBlocks) {
    const volume = blockVolumeForCycle(block, cycleId);
    const blockName = getBlockName(block);
    const currentEmployee = availableEmployees[employeeIndex];
    const nextEmployee = availableEmployees[employeeIndex + 1];

    if (!currentEmployee) {
      blockAssignments.push({
        blockId: block.id,
        blockName,
        cycleId,
        blockVolume: volume,
        assignments: [makeAssignment(undefined, 100, volume)],
        warning: "No available stow-trained employee.",
      });
      warnings.push(createWarning(`${cycleId}-${block.id}-unfilled`, `${cycleLabel}: ${blockName} is unfilled.`, "error"));
      continue;
    }

    const canAddWholeBlock = currentVolume === 0 || currentVolume + volume <= maxWorkload;
    if (canAddWholeBlock) {
      const assignment = makeAssignment(currentEmployee, 100, volume);
      blockAssignments.push({ blockId: block.id, blockName, cycleId, blockVolume: volume, assignments: [assignment] });
      addAllocation(currentEmployee, blockName, assignment.assignedVolume);
      currentVolume += assignment.assignedVolume;
      if (currentVolume >= MIN_RATE * hours) {
        employeeIndex += 1;
        currentVolume = 0;
      }
      continue;
    }

    if (nextEmployee && shouldSplitBlock(currentVolume, volume, targetWorkload, maxWorkload)) {
      const firstHalf = makeAssignment(currentEmployee, 50, volume);
      const secondHalf = makeAssignment(nextEmployee, 50, volume);
      blockAssignments.push({
        blockId: block.id,
        blockName,
        cycleId,
        blockVolume: volume,
        assignments: [firstHalf, secondHalf],
      });
      addAllocation(currentEmployee, `${blockName} 50%`, firstHalf.assignedVolume);
      addAllocation(nextEmployee, `${blockName} 50%`, secondHalf.assignedVolume);
      employeeIndex += 1;
      currentVolume = secondHalf.assignedVolume;
      if (currentVolume >= MIN_RATE * hours) {
        employeeIndex += 1;
        currentVolume = 0;
      }
      continue;
    }

    employeeIndex += 1;
    currentVolume = 0;
    const newEmployee = availableEmployees[employeeIndex];
    if (!newEmployee) {
      blockAssignments.push({
        blockId: block.id,
        blockName,
        cycleId,
        blockVolume: volume,
        assignments: [makeAssignment(undefined, 100, volume)],
        warning: "No available stow-trained employee.",
      });
      warnings.push(createWarning(`${cycleId}-${block.id}-unfilled`, `${cycleLabel}: ${blockName} is unfilled.`, "error"));
      continue;
    }

    const assignment = makeAssignment(newEmployee, 100, volume);
    blockAssignments.push({ blockId: block.id, blockName, cycleId, blockVolume: volume, assignments: [assignment] });
    addAllocation(newEmployee, blockName, assignment.assignedVolume);
    currentVolume = assignment.assignedVolume;
    if (currentVolume >= MIN_RATE * hours) {
      employeeIndex += 1;
      currentVolume = 0;
    }
  }

  const employeeAllocations = Array.from(allocationMap.values()).map((allocation) => {
    const warning = rateWarning(allocation.rate);
    if (warning) {
      warnings.push(
        createWarning(
          `${cycleId}-${allocation.employee.id}-rate`,
          `${cycleLabel}: ${employeeName(allocation.employee)} is planned at ${allocation.rate.toFixed(1)} packages/hour.`,
        ),
      );
    }
    return { ...allocation, warning };
  });

  return {
    cycleId,
    cycleLabel,
    hours,
    blockAssignments,
    employeeAllocations,
    warnings,
  };
};
