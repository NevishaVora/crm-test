export interface Enquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  source: string;
  service: string;
  status: "New" | "Follow Up" | "Converted";
  createdAt: string;
}

export const enquiries: Enquiry[] = [
  {
    id: 1,
    fullName: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 9876543210",
    source: "Website",
    service: "Website Development",
    status: "New",
    createdAt: "12 Jul 2026",
  },
  {
    id: 2,
    fullName: "Priya Patel",
    email: "priya@gmail.com",
    phone: "+91 9876543211",
    source: "Facebook",
    service: "Mobile App",
    status: "Follow Up",
    createdAt: "11 Jul 2026",
  },
  {
    id: 3,
    fullName: "Amit Shah",
    email: "amit@gmail.com",
    phone: "+91 9876543212",
    source: "Google Ads",
    service: "CRM Development",
    status: "Converted",
    createdAt: "09 Jul 2026",
  },
];