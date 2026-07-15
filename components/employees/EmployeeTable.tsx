"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import DataTable from "@/components/shared/DataTable";

import { employees } from "@/data/employees";

export default function EmployeeTable() {
  const columns = [
    {
      key: "employee",
      title: "Employee",

      render: (employee: any) => (
        <div className="flex min-w-[220px] items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white sm:h-11 sm:w-11 sm:text-base">
            {employee.fullName.charAt(0)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
              {employee.fullName}
            </h3>

            <p className="truncate text-xs text-slate-500 sm:text-sm">
              {employee.email}
            </p>
          </div>
        </div>
      ),
    },

    {
      key: "department",
      title: "Department",
    },

    {
      key: "designation",
      title: "Designation",
    },

    {
      key: "salary",
      title: "Salary",

      render: (employee: any) => (
        <span className="whitespace-nowrap text-sm font-semibold sm:text-base">
          ₹ {employee.salary.toLocaleString()}
        </span>
      ),
    },

    {
      key: "status",
      title: "Status",

      render: (employee: any) => (
        <Badge
          variant={
            employee.status === "Active"
              ? "success"
              : employee.status === "On Leave"
              ? "warning"
              : "danger"
          }
        >
          {employee.status}
        </Badge>
      ),
    },

    {
      key: "action",
      title: "Action",

      render: (employee: any) => (
        <div className="flex items-center gap-1 whitespace-nowrap sm:gap-2">
          <Link
            href={`/employees/${employee.id}`}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <Eye size={18} />
          </Link>

          <Link
            href={`/employees/edit/${employee.id}`}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <Pencil size={18} />
          </Link>

          <button className="rounded-lg p-2 transition hover:bg-red-100">
            <Trash2
              size={18}
              className="text-red-600"
            />
          </button>
        </div>
      ),
    },
  ];

  return (
    <Card
      title="Employees"
      subtitle="Manage company employees"
    >
      <DataTable
        columns={columns}
        data={employees}
      />
    </Card>
  );
}