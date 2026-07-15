"use client";

import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  UserPlus,
  Mail,
} from "lucide-react";

const notifications = [
  {
    id: 1,
    title: "New Customer Added",
    description: "Rahul Sharma has been added successfully.",
    time: "2 min ago",
    icon: UserPlus,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "Payment Received",
    description: "Invoice #INV-2026-001 paid successfully.",
    time: "10 min ago",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    title: "Pending Follow Up",
    description: "You have 5 pending follow-ups today.",
    time: "30 min ago",
    icon: AlertTriangle,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 4,
    title: "New Email",
    description: "Customer replied to your quotation.",
    time: "1 hour ago",
    icon: Mail,
    color: "bg-purple-100 text-purple-600",
  },
];

export default function Notifications() {
  return (
    <div className="rounded-2xl lg:rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 p-4 sm:p-5 lg:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-blue-100">
            <Bell
              size={20}
              className="text-blue-600 sm:h-[22px] sm:w-[22px]"
            />
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Notifications
            </h2>

            <p className="text-xs sm:text-sm text-slate-500">
              Latest system updates
            </p>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-slate-100">
        {notifications.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex gap-3 sm:gap-4 p-4 sm:p-5 transition hover:bg-slate-50"
            >
              <div
                className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl ${item.color}`}
              >
                <Icon
                  size={18}
                  className="sm:h-5 sm:w-5"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {item.title}
                  </h3>

                  <span className="text-[11px] sm:text-xs text-slate-400 whitespace-nowrap">
                    {item.time}
                  </span>
                </div>

                <p className="mt-1 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}