import {
  CheckCircle2,
  UserPlus,
  FileText,
  DollarSign,
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "New customer registered",
    description: "Rahul Sharma created an account.",
    time: "5 min ago",
    icon: UserPlus,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "Invoice Paid",
    description: "INV-2048 payment received.",
    time: "18 min ago",
    icon: DollarSign,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    title: "Lead Converted",
    description: "Amit Patel became a customer.",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 4,
    title: "New Report Generated",
    description: "Monthly sales report created.",
    time: "Today",
    icon: FileText,
    color: "bg-purple-100 text-purple-600",
  },
];

export default function RecentActivity() {
  return (
    <div className="rounded-2xl lg:rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 sm:mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg sm:text-xl lg:text-xl font-bold text-slate-900">
            Recent Activity
          </h2>

          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Latest updates from your CRM
          </p>
        </div>
      </div>

      {/* Activities */}
      <div className="space-y-4 sm:space-y-5 lg:space-y-6">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={activity.id}
              className="flex gap-3 sm:gap-4"
            >
              {/* Icon */}
              <div
                className={`flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-xl lg:rounded-2xl ${activity.color}`}
              >
                <Icon
                  size={18}
                  className="sm:h-5 sm:w-5 lg:h-[22px] lg:w-[22px]"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {activity.title}
                  </h3>

                  <span className="text-[11px] sm:text-xs text-slate-400 whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>

                <p className="mt-1 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-500">
                  {activity.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}