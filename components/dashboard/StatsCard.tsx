import { ArrowUpRight, ArrowDownRight, LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: LucideIcon;
}

export default function StatsCard({
  title,
  value,
  change,
  positive = true,
  icon: Icon,
}: StatsCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl lg:rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Background Decoration */}
      <div className="absolute -right-8 -top-8 h-24 w-24 sm:h-28 sm:w-28 lg:-right-10 lg:-top-10 lg:h-32 lg:w-32 rounded-full bg-blue-50 transition-all duration-500 group-hover:scale-125" />

      <div className="relative flex items-start justify-between gap-3">

        <div className="min-w-0 flex-1">

          <p className="text-xs sm:text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 break-words">
            {value}
          </h2>

          <div
            className={`mt-4 sm:mt-5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 sm:px-3 text-[11px] sm:text-xs font-semibold ${
              positive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {positive ? (
              <ArrowUpRight
                size={14}
                className="sm:h-[15px] sm:w-[15px]"
              />
            ) : (
              <ArrowDownRight
                size={14}
                className="sm:h-[15px] sm:w-[15px]"
              />
            )}

            {change}
          </div>

        </div>

        <div className="flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-lg lg:rounded-xl bg-blue-800 text-white shadow-lg">
          <Icon
            size={18}
            className="sm:h-5 sm:w-5"
          />
        </div>

      </div>

    </div>
  );
}