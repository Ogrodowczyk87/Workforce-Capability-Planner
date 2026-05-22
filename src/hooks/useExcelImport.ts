import { useMemo, useState } from "react";
import type { ExcelImportResult, ImportPreviewRow } from "../types/excel";
import { parseWorkbook } from "../lib/excel/parseWorkbook";
import { parseSortZone } from "../lib/planner/parseSortZone";
import { findBlockForAisle, getBlockName } from "../lib/planner/physicalLayout";
import { splitCycleVolume } from "../lib/planner/cycleSplit";

interface ExcelImportState {
  result: ExcelImportResult | null;
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
  importFile: (file: File) => Promise<void>;
}

export const useExcelImport = (): ExcelImportState & { previewRows: ImportPreviewRow[] } => {
  const [result, setResult] = useState<ExcelImportResult | null>(null);
  const [status, setStatus] = useState<ExcelImportState["status"]>("idle");
  const [error, setError] = useState<string | null>(null);

  const importFile = async (file: File) => {
    setStatus("loading");
    setError(null);
    try {
      const parsed = await parseWorkbook(file);
      setResult(parsed);
      setStatus("success");
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof Error ? caught.message : "Unable to import workbook.");
    }
  };

  const previewRows = useMemo<ImportPreviewRow[]>(() => {
    return (result?.rows ?? []).slice(0, 100).flatMap((row) => {
      const parsed = parseSortZone(row.sortZone);
      if (!parsed) return [];
      const block = findBlockForAisle(parsed.area, parsed.aisleNumber);
      const cycleVolumes = splitCycleVolume(row);
      return {
        sortZone: row.sortZone,
        aisleId: parsed.aisleId,
        blockId: block ? getBlockName(block) : "Unknown",
        totalVolume: row.plannedPackageCount,
        ...cycleVolumes,
      };
    });
  }, [result]);

  return { result, status, error, importFile, previewRows };
};
