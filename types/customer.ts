export interface Customer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  status: "Active" | "Inactive" | "Pending";
  createdAt: string;
}