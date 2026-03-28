"use client";

import type { FinancialsSlideData } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface FinancialsSlideProps {
  data: FinancialsSlideData;
}

export function FinancialsSlide({ data }: FinancialsSlideProps) {
  const { projections } = data;

  const chartData = [
    { year: "Year 1", arr: projections.year1.arr, customers: projections.year1.customers },
    { year: "Year 2", arr: projections.year2.arr, customers: projections.year2.customers },
    { year: "Year 3", arr: projections.year3.arr, customers: projections.year3.customers },
  ];

  const { assumptions } = projections;

  return (
    <div className="flex h-full w-full flex-col bg-[#111111] px-14 py-10">
      {/* Title */}
      <h2 className="mb-6 text-3xl font-bold text-white">
        Financial Projections
      </h2>

      <div className="flex flex-1 gap-8">
        {/* Bar chart */}
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0.5} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
                vertical={false}
              />
              <XAxis
                dataKey="year"
                tick={{ fill: "rgba(156,163,175,0.8)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(156,163,175,0.8)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatCurrency(v)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "8px",
                  color: "white",
                }}
                formatter={(value: number) => [formatCurrency(value), "ARR"]}
                labelStyle={{ color: "#aaaaaa" }}
              />
              <Bar dataKey="arr" radius={[6, 6, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill="url(#barGradient)" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Right: Key numbers + assumptions */}
        <div className="flex w-56 flex-col gap-4">
          {/* ARR by year */}
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              ARR Targets
            </p>
            {[
              { label: "Year 1", value: projections.year1.arr },
              { label: "Year 2", value: projections.year2.arr },
              { label: "Year 3", value: projections.year3.arr },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0"
              >
                <span className="text-sm text-gray-400">{row.label}</span>
                <span className="text-sm font-bold text-white">
                  {formatCurrency(row.value)}
                </span>
              </div>
            ))}
          </div>

          {/* Assumptions */}
          <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Key Assumptions
            </p>
            {[
              { label: "Starting MRR", value: formatCurrency(assumptions.startingMRR) },
              { label: "Y1 Growth/mo", value: `${assumptions.monthlyGrowthRateY1}%` },
              { label: "Churn/mo", value: `${assumptions.churnRate}%` },
              { label: "ACV", value: formatCurrency(assumptions.acv) },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0"
              >
                <span className="text-xs text-gray-500">{row.label}</span>
                <span className="text-xs font-medium text-gray-300">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-gray-600 italic">
            Conservative projections based on comparable SaaS benchmarks.
          </p>
        </div>
      </div>
    </div>
  );
}
