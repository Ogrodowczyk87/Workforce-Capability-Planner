import type { Employee } from "../../types/employee";
import type { PlannerWarning } from "../../types/planner";
import { MAX_RATE, MIN_RATE } from "./constants";

export const isStowTrainedAvailable = (employee: Employee): boolean =>
  employee.availabilityStatus === "available" && employee.trainingTags.includes("stow");

export const rateWarning = (rate: number): string | undefined => {
  if (rate < MIN_RATE) return `Rate below acceptable range (${MIN_RATE}-410).`;
  if (rate > MAX_RATE) return `Rate above acceptable range (390-${MAX_RATE}).`;
  return undefined;
};

export const employeeTrainingWarning = (employee?: Employee): string | undefined => {
  if (!employee) return "No employee selected.";
  if (!employee.trainingTags.includes("stow")) {
    return "Selected employee does not have required stow training.";
  }
  return undefined;
};

export const createWarning = (
  id: string,
  message: string,
  severity: PlannerWarning["severity"] = "warning",
): PlannerWarning => ({ id, message, severity });
