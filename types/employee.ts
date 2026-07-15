export type EmployeeStatus =
  | "Active"
  | "Inactive"
  | "On Leave";

export interface Employee {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: number;
  joiningDate: string;
  status: EmployeeStatus;
}