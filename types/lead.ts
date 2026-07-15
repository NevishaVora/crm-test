export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal"
  | "Won"
  | "Lost";

export interface Lead {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  source: string;
  status: LeadStatus;
  value: number;
  assignedTo: string;
  createdAt: string;
}