export type AvailabilityStatus = "available" | "unavailable";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  trainingTags: string[];
  availabilityStatus: AvailabilityStatus;
}
