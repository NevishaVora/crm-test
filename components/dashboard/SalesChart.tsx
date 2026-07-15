"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 4200 },
  { month: "Feb", sales: 5200 },
  { month: "Mar", sales: 4800 },
  { month: "Apr", sales: 7100 },
  { month: "May", sales: 6800 },
  { month: "Jun", sales: 8600 },
  { month: "Jul", sales: 9100 },
];

export default function SalesChart() {
  return (
    <div className="rounded-2xl lg:rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 sm:mb-6 lg:mb-8 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl lg:text-xl font-bold text-slate-900">
            Sales Overview
          </h2>

          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Monthly revenue performance
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-blue-700">
          2026
        </span>
      </div>

      {/* Chart */}
      <div className="h-[240px] sm:h-[300px] lg:h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={salesData}>
            <defs>
              <linearGradient
                id="sales"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#2563EB"
                  stopOpacity={0.4}
                />
                <stop
                  offset="95%"
                  stopColor="#2563EB"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#64748B",
                fontSize: 11,
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#64748B",
                fontSize: 11,
              }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="sales"
              stroke="#2563EB"
              strokeWidth={3}
              fill="url(#sales)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}