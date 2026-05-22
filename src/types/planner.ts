import type { Employee } from "./employee";

export interface ParsedSortZone {
  area: "A" | "B";
  aisleNumber: number;
  aisleId: string;
}

export interface AisleVolume {
  area: "A" | "B";
  aisleNumber: number;
  aisleId: string;
  totalVolume: number;
  cycle1Volume: number;
  cycle2Volume: number;
}

export interface AisleBlock {
  id: string;
  area: "A" | "B";
  startAisle: number;
  endAisle: number;
  section: "A 1-28" | "A 29-52" | "B 1-26" | "B 27-52";
  order: number;
  totalVolume: number;
  cycle1Volume: number;
  cycle2Volume: number;
  isOpen: boolean;
}

export type CycleId = "cycle1" | "cycle2";

export interface CyclePlan {
  cycleId: CycleId;
  label: string;
  hours: number;
  volume: number;
  requiredStowers: number;
}

export interface Assignment {
  employeeId: string | null;
  employeeName: string;
  percentage: 50 | 100;
  assignedVolume: number;
  warning?: string;
}

export interface BlockAssignment {
  blockId: string;
  blockName: string;
  cycleId: CycleId;
  blockVolume: number;
  assignments: Assignment[];
  warning?: string;
}

export interface EmployeeAllocation {
  employee: Employee;
  blocks: string[];
  assignedVolume: number;
  rate: number;
  warning?: string;
}

export interface PlannerWarning {
  id: string;
  message: string;
  severity: "info" | "warning" | "error";
  cycleId?: CycleId;
}

export interface AllocationResult {
  cycleId: CycleId;
  cycleLabel: string;
  hours: number;
  blockAssignments: BlockAssignment[];
  employeeAllocations: EmployeeAllocation[];
  warnings: PlannerWarning[];
}
