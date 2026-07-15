"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import DataTable from "@/components/shared/DataTable";

import { enquiries } from "@/data/enquiries";

export default function EnquiryTable() {
  const columns = [
    {
      key: "customer",
      title: "Customer",

      render: (item: any) => (
        <div className="flex min-w-[220px] items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm sm:text-base font-bold text-white">
            {item.fullName.charAt(0)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm sm:text-base font-semibold text-slate-900">
              {item.fullName}
            </h3>

            <p className="truncate text-xs sm:text-sm text-slate-500">
              {item.email}
            </p>
          </div>
        </div>
      ),
    },

    {
      key: "service",
      title: "Service",
    },

    {
      key: "source",
      title: "Source",
    },

    {
      key: "phone",
      title: "Phone",

      render: (item: any) => (
        <span className="whitespace-nowrap text-sm sm:text-base">
          {item.phone}
        </span>
      ),
    },

    {
      key: "status",
      title: "Status",

      render: (item: any) => (
        <Badge
          variant={
            item.status === "Converted"
              ? "success"
              : item.status === "Follow Up"
              ? "warning"
              : "primary"
          }
        >
          {item.status}
        </Badge>
      ),
    },

    {
      key: "action",
      title: "Action",

      render: (item: any) => (
        <div className="flex items-center gap-1 sm:gap-2 whitespace-nowrap">
          <Link
            href={`/enquiries/${item.id}`}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <Eye size={18} />
          </Link>

          <Link
            href={`/enquiries/edit/${item.id}`}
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
      title="Enquiries"
      subtitle="Manage all enquiries"
    >
      <DataTable
        columns={columns}
        data={enquiries}
      />
    </Card>
  );
}