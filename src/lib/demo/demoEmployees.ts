import type { Employee } from "../../types/employee";

export const demoEmployees: Employee[] = [
  { id: "demo-1", firstName: "John", lastName: "Smith", trainingTags: ["stow"], availabilityStatus: "available" },
  { id: "demo-2", firstName: "Anna", lastName: "Brown", trainingTags: ["stow"], availabilityStatus: "available" },
  { id: "demo-3", firstName: "Maya", lastName: "Patel", trainingTags: ["stow"], availabilityStatus: "available" },
  { id: "demo-4", firstName: "Leo", lastName: "Morris", trainingTags: ["stow"], availabilityStatus: "available" },
  { id: "demo-5", firstName: "Sara", lastName: "Jones", trainingTags: ["pick"], availabilityStatus: "available" },
  { id: "demo-6", firstName: "Owen", lastName: "Taylor", trainingTags: ["stow"], availabilityStatus: "unavailable" },
];
