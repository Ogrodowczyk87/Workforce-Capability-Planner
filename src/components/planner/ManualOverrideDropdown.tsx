import type { Employee } from "../../types/employee";
import type { Assignment } from "../../types/planner";
import { formatEmployeeName } from "../../utils/formatters";
import { employeeTrainingWarning } from "../../lib/planner/validation";
import { WarningBadge } from "./WarningBadge";

interface Props {
  assignment: Assignment;
  employees: Employee[];
  onChange: (assignment: Assignment) => void;
}

export const ManualOverrideDropdown = ({ assignment, employees, onChange }: Props) => {
  const selectedEmployee = employees.find((employee) => employee.id === assignment.employeeId);
  const warning = assignment.employeeId ? employeeTrainingWarning(selectedEmployee) : assignment.warning;

  return (
    <div className="flex min-w-48 flex-col gap-1">
      <select
        className="focus-ring rounded-md border border-line px-2 py-1 text-sm"
        value={assignment.employeeId ?? ""}
        onChange={(event) => {
          const employee = employees.find((candidate) => candidate.id === event.target.value);
          onChange({
            ...assignment,
            employeeId: employee?.id ?? null,
            employeeName: employee ? formatEmployeeName(employee.firstName, employee.lastName) : "Unfilled",
            warning: employeeTrainingWarning(employee),
          });
        }}
      >
        <option value="">Unfilled</option>
        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>{formatEmployeeName(employee.firstName, employee.lastName)}</option>
        ))}
      </select>
      <WarningBadge warning={warning} />
    </div>
  );
};
