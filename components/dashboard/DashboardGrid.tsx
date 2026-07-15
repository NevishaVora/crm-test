"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18500 },
  { month: "Mar", revenue: 15800 },
  { month: "Apr", revenue: 22600 },
  { month: "May", revenue: 24800 },
  { month: "Jun", revenue: 28600 },
  { month: "Jul", revenue: 31400 },
];

export default function RevenueChart() {
  return (
    <div className="rounded-2xl lg:rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 sm:mb-6 lg:mb-8 flex items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Revenue Overview
          </h2>

          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Monthly revenue analytics
          </p>
        </div>

        <div className="rounded-lg sm:rounded-xl bg-green-100 px-3 py-1.5 sm:px-4 sm:py-2 shrink-0">
          <span className="text-sm sm:text-base font-semibold text-green-700">
            +24%
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[240px] sm:h-[300px] lg:h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barCategoryGap="30%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{
                fontSize: 11,
              }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{
                fontSize: 11,
              }}
            />

            <Tooltip />

            <Bar
              dataKey="revenue"
              fill="#1E40AF"
              radius={[8, 8, 0, 0]}
              barSize={24}
              activeBar={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}