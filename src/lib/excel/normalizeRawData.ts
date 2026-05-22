import type { RawDataRow } from "../../types/excel";

const normaliseHeader = (header: string): string => header.trim().toLowerCase().replace(/[^a-z0-9]/g, "");

const findColumn = (columns: string[], candidates: string[]): string | undefined => {
  const normalizedCandidates = candidates.map(normaliseHeader);
  return columns.find((column) => normalizedCandidates.includes(normaliseHeader(column)));
};

const toNumber = (value: unknown): number => {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/,/g, "").trim());
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

export const normalizeRawData = (records: Record<string, unknown>[]): { rows: RawDataRow[]; usedCycleColumns: boolean } => {
  const columns = Object.keys(records[0] ?? {});
  const sortZoneColumn = findColumn(columns, ["Sort Zone", "SortZone"]);
  const plannedCountColumn = findColumn(columns, ["Planned Package Count", "PlannedPackageCount"]);
  const cycle1Column = findColumn(columns, ["Cycle 1 Package Count", "Cycle 1 Volume", "C1"]);
  const cycle2Column = findColumn(columns, ["Cycle 2 Package Count", "Cycle 2 Volume", "C2"]);

  if (!sortZoneColumn || !plannedCountColumn) {
    throw new Error("RAWDATA must include Sort Zone and Planned Package Count columns.");
  }

  return {
    usedCycleColumns: Boolean(cycle1Column || cycle2Column),
    rows: records
      .map((record) => ({
        sortZone: String(record[sortZoneColumn] ?? "").trim(),
        plannedPackageCount: toNumber(record[plannedCountColumn]),
        cycle1PackageCount: cycle1Column ? toNumber(record[cycle1Column]) : undefined,
        cycle2PackageCount: cycle2Column ? toNumber(record[cycle2Column]) : undefined,
      }))
      .filter((row) => row.sortZone.length > 0 && row.plannedPackageCount > 0),
  };
};
