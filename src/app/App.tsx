import { useState } from "react";
import { AisleBlockSelector } from "../components/aisles/AisleBlockSelector";
import { ExcelImportPanel } from "../components/excel/ExcelImportPanel";
import { ImportPreviewTable } from "../components/excel/ImportPreviewTable";
import { EmployeePool } from "../components/employees/EmployeePool";
import { PageHeader } from "../components/layout/PageHeader";
import { SectionCard } from "../components/layout/SectionCard";
import { AllocationTabs } from "../components/planner/AllocationTabs";
import { PlannerSummary } from "../components/planner/PlannerSummary";
import { exportPlan } from "../lib/excel/exportPlan";
import type { Employee } from "../types/employee";
import { useExcelImport } from "../hooks/useExcelImport";
import { usePlanner } from "../hooks/usePlanner";

export const App = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const { result, status, error, importFile, previewRows } = useExcelImport();
  const planner = usePlanner(result?.rows ?? [], employees);

  return (
    <div className="min-h-screen bg-[#eef3f8]">
      <PageHeader />
      <main className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <SectionCard title="Excel Import Panel">
          <ExcelImportPanel result={result} status={status} error={error} onFileSelected={importFile} />
        </SectionCard>

        <SectionCard title="Import Preview Table">
          <ImportPreviewTable rows={previewRows} />
        </SectionCard>

        <SectionCard title="Physical Aisle Block Selector">
          <AisleBlockSelector blocks={planner.blocks} onToggle={planner.setBlockOpen} />
        </SectionCard>

        <SectionCard title="Employee Pool">
          <EmployeePool employees={employees} setEmployees={setEmployees} />
        </SectionCard>

        <SectionCard title="Calculator Summary">
          <PlannerSummary
            blocks={planner.blocks}
            cyclePlans={planner.cyclePlans}
            employees={employees}
            allocations={planner.allocationResults}
          />
        </SectionCard>

        <SectionCard
          title="Allocation Result"
          action={
            <button
              className="focus-ring rounded-md bg-cyan-700 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              disabled={planner.allocationResults.every((allocation) => allocation.blockAssignments.length === 0)}
              onClick={() => exportPlan(planner.allocationResults)}
            >
              Export final plan XLSX
            </button>
          }
        >
          <AllocationTabs
            results={planner.allocationResults}
            employees={employees}
            onAssignmentChange={(blockAssignment) => planner.updateBlockAssignment(blockAssignment.cycleId, blockAssignment)}
          />
        </SectionCard>
      </main>
    </div>
  );
};
