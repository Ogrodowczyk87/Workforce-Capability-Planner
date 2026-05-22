import * as XLSX from "xlsx";
import type { ExcelImportResult } from "../../types/excel";
import { normalizeRawData } from "./normalizeRawData";

export const parseWorkbook = async (file: File): Promise<ExcelImportResult> => {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const sheetName = workbook.SheetNames.find((name) => name.trim().toUpperCase() === "RAWDATA");

  if (!sheetName) {
    throw new Error("Could not find a RAWDATA sheet in the workbook.");
  }

  const sheet = workbook.Sheets[sheetName];
  const records = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  const columns = Object.keys(records[0] ?? {});
  const normalized = normalizeRawData(records);

  return {
    sheetName,
    columns,
    rows: normalized.rows,
    usedCycleColumns: normalized.usedCycleColumns,
  };
};
