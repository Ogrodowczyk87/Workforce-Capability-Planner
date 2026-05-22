import type { ImportPreviewRow } from "../../types/excel";
import { formatNumber } from "../../utils/formatters";

interface Props {
  rows: ImportPreviewRow[];
}

export const ImportPreviewTable = ({ rows }: Props) => (
  <div className="overflow-x-auto">
    <table className="min-w-full text-left text-sm">
      <thead className="bg-slate-100 text-xs uppercase text-slate-600">
        <tr>
          {["Sort Zone", "Parsed Aisle", "Physical Block", "Total", "Cycle 1", "Cycle 2"].map((header) => (
            <th className="px-3 py-2 font-semibold" key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {rows.map((row) => (
          <tr key={`${row.sortZone}-${row.aisleId}`}>
            <td className="px-3 py-2 font-medium">{row.sortZone}</td>
            <td className="px-3 py-2">{row.aisleId}</td>
            <td className="px-3 py-2">{row.blockId}</td>
            <td className="px-3 py-2">{formatNumber(row.totalVolume)}</td>
            <td className="px-3 py-2">{formatNumber(row.cycle1Volume)}</td>
            <td className="px-3 py-2">{formatNumber(row.cycle2Volume)}</td>
          </tr>
        ))}
        {rows.length === 0 && (
          <tr>
            <td className="px-3 py-6 text-center text-slate-500" colSpan={6}>Import a workbook to preview RAWDATA.</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
