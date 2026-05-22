import type { ExcelImportResult } from "../../types/excel";
import { formatNumber } from "../../utils/formatters";

interface Props {
  result: ExcelImportResult | null;
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
  onFileSelected: (file: File) => void;
}

export const ExcelImportPanel = ({ result, status, error, onFileSelected }: Props) => {
  const totalVolume = result?.rows.reduce((total, row) => total + row.plannedPackageCount, 0) ?? 0;

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-cyan-500 bg-cyan-50 px-4 py-8 text-center text-cyan-900 focus-within:ring-2 focus-within:ring-cyan-500">
        <span className="text-sm font-semibold">Upload Excel workbook</span>
        <span className="mt-1 text-xs text-cyan-800">RAWDATA sheet required</span>
        <input
          className="sr-only"
          type="file"
          accept=".xlsx,.xls,.xlsm"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onFileSelected(file);
          }}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Status" value={status === "loading" ? "Importing" : status} />
        <Metric label="Detected sheet" value={result?.sheetName ?? "-"} />
        <Metric label="Imported locations" value={formatNumber(result?.rows.length ?? 0)} />
        <Metric label="Total volume" value={formatNumber(totalVolume)} />
        <div className="sm:col-span-2 lg:col-span-4">
          <p className="text-xs font-medium uppercase text-slate-500">Detected columns</p>
          <p className="mt-1 text-sm text-slate-700">{result?.columns.join(", ") || "-"}</p>
          {result?.usedCycleColumns && <p className="mt-2 text-sm text-cyan-700">Cycle-specific columns detected.</p>}
          {error && <p className="mt-2 text-sm font-medium text-red-700">{error}</p>}
        </div>
      </div>
    </div>
  );
};

const Metric = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-md border border-line bg-panel p-3">
    <p className="text-xs font-medium uppercase text-slate-500">{label}</p>
    <p className="mt-1 text-lg font-semibold text-ink">{value}</p>
  </div>
);
