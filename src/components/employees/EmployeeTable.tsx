import type { Employee } from "../../types/employee";
import { formatEmployeeName } from "../../utils/formatters";

interface Props {
  employees: Employee[];
  onChange: (employee: Employee) => void;
  onRemove: (employeeId: string) => void;
}

export const EmployeeTable = ({ employees, onChange, onRemove }: Props) => (
  <div className="mt-4 overflow-x-auto">
    <table className="min-w-full text-left text-sm">
      <thead className="bg-slate-100 text-xs uppercase text-slate-600">
        <tr>
          {["Employee", "Availability", "Stow trained", ""].map((header) => (
            <th className="px-3 py-2 font-semibold" key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {employees.map((employee) => (
          <tr key={employee.id}>
            <td className="px-3 py-2 font-medium">{formatEmployeeName(employee.firstName, employee.lastName)}</td>
            <td className="px-3 py-2">
              <select
                className="focus-ring rounded-md border border-line px-2 py-1"
                value={employee.availabilityStatus}
                onChange={(event) => onChange({ ...employee, availabilityStatus: event.target.value as Employee["availabilityStatus"] })}
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </td>
            <td className="px-3 py-2">
              <input
                type="checkbox"
                checked={employee.trainingTags.includes("stow")}
                onChange={(event) => {
                  const tags = event.target.checked
                    ? Array.from(new Set([...employee.trainingTags, "stow"]))
                    : employee.trainingTags.filter((tag) => tag !== "stow");
                  onChange({ ...employee, trainingTags: tags });
                }}
              />
            </td>
            <td className="px-3 py-2 text-right">
              <button className="text-sm font-medium text-red-700" onClick={() => onRemove(employee.id)}>Remove</button>
            </td>
          </tr>
        ))}
        {employees.length === 0 && (
          <tr><td className="px-3 py-6 text-center text-slate-500" colSpan={4}>Add employees or load demo employees.</td></tr>
        )}
      </tbody>
    </table>
  </div>
);
