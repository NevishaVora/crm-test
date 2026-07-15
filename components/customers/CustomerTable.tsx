"use client";

import Link from "next/link";
import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import DataTable from "@/components/shared/DataTable";

import { customers } from "@/data/customers";

export default function CustomerTable() {
  const columns = [
    {
      key: "customer",
      title: "Customer",

      render: (customer: any) => (
        <div className="flex items-center gap-2 sm:gap-3 min-w-[220px]">
          <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm sm:text-base font-bold text-white">
            {customer.firstName.charAt(0)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm sm:text-base font-semibold text-slate-900">
              {customer.firstName} {customer.lastName}
            </h3>

            <p className="truncate text-xs sm:text-sm text-slate-500">
              {customer.email}
            </p>
          </div>
        </div>
      ),
    },

    {
      key: "company",
      title: "Company",
    },

    {
      key: "phone",
      title: "Phone",
    },

    {
      key: "city",
      title: "City",
    },

    {
      key: "status",
      title: "Status",

      render: (customer: any) => (
        <Badge
          variant={
            customer.status === "Active"
              ? "success"
              : customer.status === "Pending"
              ? "warning"
              : "danger"
          }
        >
          {customer.status}
        </Badge>
      ),
    },

    {
      key: "createdAt",
      title: "Created",
    },

    {
      key: "action",
      title: "Action",

      render: (customer: any) => (
        <div className="flex items-center gap-1 sm:gap-2 whitespace-nowrap">
          <Link
            href={`/customers/${customer.id}`}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <Eye size={18} />
          </Link>

          <Link
            href={`/customers/edit/${customer.id}`}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <Pencil size={18} />
          </Link>

          <button className="rounded-lg p-2 hover:bg-red-100">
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
      title="Customers"
      subtitle="Manage all customers"
    >
      <DataTable
        columns={columns}
        data={customers}
      />
    </Card>
  );
}