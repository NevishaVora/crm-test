import {
  LayoutDashboard,
  Users,
  UserPlus,
  ClipboardList,
  Briefcase,
  CheckSquare,
  FileText,
  BarChart3,
  Settings,
  UserCircle,
} from "lucide-react";

export const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    title: "Customers",
    href: "/customers",
    icon: Users,
  },

  {
    title: "Leads",
    href: "/leads",
    icon: UserPlus,
  },

  {
    title: "Enquiries",
    href: "/enquiries",
    icon: ClipboardList,
  },

  {
    title: "Employees",
    href: "/employees",
    icon: Briefcase,
  },

  {
    title: "Tasks",
    href: "/tasks",
    icon: CheckSquare,
  },


  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },

  {
    title: "Profile",
    href: "/profile",
    icon: UserCircle,
  },
];