import { useState } from "react";
import type { Employee } from "../../types/employee";

interface Props {
  onAdd: (employee: Employee) => void;
}

export const EmployeeForm = ({ onAdd }: Props) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isStowTrained, setIsStowTrained] = useState(true);

  return (
    <form
      className="grid gap-3 md:grid-cols-[1fr_1fr_auto_auto]"
      onSubmit={(event) => {
        event.preventDefault();
        if (!firstName.trim() && !lastName.trim()) return;
        onAdd({
          id: crypto.randomUUID(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          availabilityStatus: "available",
          trainingTags: isStowTrained ? ["stow"] : [],
        });
        setFirstName("");
        setLastName("");
        setIsStowTrained(true);
      }}
    >
      <input className="focus-ring rounded-md border border-line px-3 py-2" placeholder="First name" value={firstName} onChange={(event) => setFirstName(event.target.value)} />
      <input className="focus-ring rounded-md border border-line px-3 py-2" placeholder="Last name" value={lastName} onChange={(event) => setLastName(event.target.value)} />
      <label className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm">
        <input type="checkbox" checked={isStowTrained} onChange={(event) => setIsStowTrained(event.target.checked)} />
        Stow
      </label>
      <button className="focus-ring rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white" type="submit">Add employee</button>
    </form>
  );
};
