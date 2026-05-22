import type { Employee } from "../../types/employee";
import { demoEmployees } from "../../lib/demo/demoEmployees";
import { EmployeeForm } from "./EmployeeForm";
import { EmployeeTable } from "./EmployeeTable";

interface Props {
  employees: Employee[];
  setEmployees: (employees: Employee[]) => void;
}

export const EmployeePool = ({ employees, setEmployees }: Props) => (
  <div>
    <div className="flex flex-col gap-3">
      <EmployeeForm onAdd={(employee) => setEmployees([...employees, employee])} />
      <div>
        <button
          className="focus-ring rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-ink"
          onClick={() => setEmployees(demoEmployees)}
        >
          Use demo employees
        </button>
      </div>
    </div>
    <EmployeeTable
      employees={employees}
      onChange={(updated) => setEmployees(employees.map((employee) => employee.id === updated.id ? updated : employee))}
      onRemove={(employeeId) => setEmployees(employees.filter((employee) => employee.id !== employeeId))}
    />
  </div>
);
