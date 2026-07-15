"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import DataTable from "@/components/shared/DataTable";

import { leads } from "@/data/leads";

export default function LeadTable() {
  const columns = [
    {
      key: "lead",
      title: "Lead",

      render: (lead: any) => (
        <div className="flex min-w-[220px] items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm sm:text-base font-bold text-white">
            {lead.fullName.charAt(0)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm sm:text-base font-semibold text-slate-900">
              {lead.fullName}
            </h3>

            <p className="truncate text-xs sm:text-sm text-slate-500">
              {lead.email}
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
      key: "source",
      title: "Source",
    },

    {
      key: "assignedTo",
      title: "Assigned",
    },

    {
      key: "value",
      title: "Value",

      render: (lead: any) => (
        <span className="whitespace-nowrap text-sm sm:text-base font-semibold">
          ₹ {lead.value.toLocaleString()}
        </span>
      ),
    },

    {
      key: "status",
      title: "Status",

      render: (lead: any) => (
        <Badge
          variant={
            lead.status === "Won"
              ? "success"
              : lead.status === "Lost"
              ? "danger"
              : lead.status === "Proposal"
              ? "primary"
              : "warning"
          }
        >
          {lead.status}
        </Badge>
      ),
    },

    {
      key: "action",
      title: "Action",

      render: (lead: any) => (
        <div className="flex items-center gap-1 sm:gap-2 whitespace-nowrap">

          <Link
            href={`/leads/${lead.id}`}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <Eye size={18} />
          </Link>

          <Link
            href={`/leads/edit/${lead.id}`}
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
      title="Lead Management"
      subtitle="Manage all leads"
    >
      <DataTable
        columns={columns}
        data={leads}
      />
    </Card>
  );
}