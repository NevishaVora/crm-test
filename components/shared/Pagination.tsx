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
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex items-center justify-between border-b border-slate-200 p-6">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100">

            <Bell
              size={22}
              className="text-blue-600"
            />

          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-900">
              Notifications
            </h2>

            <p className="text-sm text-slate-500">
              Latest system updates
            </p>

          </div>

        </div>

      </div>

      <div className="divide-y divide-slate-100">

        {notifications.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex gap-4 p-5 transition hover:bg-slate-50"
            >

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}
              >
                <Icon size={20} />
              </div>

              <div className="flex-1">

                <div className="flex items-center justify-between">

                  <h3 className="font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <span className="text-xs text-slate-400">
                    {item.time}
                  </span>

                </div>

                <p className="mt-1 text-sm leading-6 text-slate-500">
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