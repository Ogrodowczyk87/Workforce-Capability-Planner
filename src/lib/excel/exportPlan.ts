import * as XLSX from "xlsx";
import type { AllocationResult } from "../../types/planner";

interface ExportRow {
  Cycle: string;
  Block: string;
  "Employee 1": string;
  "Employee 1 Percentage": string;
  "Employee 2": string;
  "Employee 2 Percentage": string;
  "Block Volume": number;
  "Employee 1 Assigned Volume": number;
  "Employee 2 Assigned Volume": number;
  "Employee 1 Rate": number;
  "Employee 2 Rate": number;
  Warning: string;
}

export const exportPlan = (results: AllocationResult[]): void => {
  const rows: ExportRow[] = results.flatMap((result) =>
    result.blockAssignments.map((block) => {
      const [first, second] = block.assignments;
      return {
        Cycle: result.cycleLabel,
        Block: block.blockName,
        "Employee 1": first?.employeeName ?? "",
        "Employee 1 Percentage": first ? `${first.percentage}%` : "",
        "Employee 2": second?.employeeName ?? "",
        "Employee 2 Percentage": second ? `${second.percentage}%` : "",
        "Block Volume": block.blockVolume,
        "Employee 1 Assigned Volume": first?.assignedVolume ?? 0,
        "Employee 2 Assigned Volume": second?.assignedVolume ?? 0,
        "Employee 1 Rate": first ? first.assignedVolume / result.hours : 0,
        "Employee 2 Rate": second ? second.assignedVolume / result.hours : 0,
        Warning: block.warning ?? [first?.warning, second?.warning].filter(Boolean).join("; "),
      };
    }),
  );

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Allocation");
  XLSX.writeFile(workbook, "warehouse-allocation-plan.xlsx");
};
