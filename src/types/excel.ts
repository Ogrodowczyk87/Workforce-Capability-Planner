export interface RawDataRow {
  sortZone: string;
  plannedPackageCount: number;
  cycle1PackageCount?: number;
  cycle2PackageCount?: number;
}

export interface ImportPreviewRow {
  sortZone: string;
  aisleId: string;
  blockId: string;
  totalVolume: number;
  cycle1Volume: number;
  cycle2Volume: number;
}

export interface ExcelImportResult {
  sheetName: string;
  columns: string[];
  rows: RawDataRow[];
  usedCycleColumns: boolean;
}
