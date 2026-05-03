"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const palette = ["#0a6c6d", "#b84a2f", "#38556b", "#d08c35", "#5d7a52"];

type PartyDistributionChartProps = {
  distribution: Record<string, number>;
};

export function PartyDistributionChart({ distribution }: PartyDistributionChartProps) {
  const chartData = Object.entries(distribution).map(([party, seats]) => ({ party, seats }));

  return (
    <div className="h-80 rounded-2xl border border-black/5 bg-white/85 p-4 shadow-card animate-rise">
      <h2 className="text-lg font-semibold">Party-Wise Seat Distribution</h2>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d8d4cb" />
            <XAxis dataKey="party" tick={{ fill: "#172126", fontSize: 12 }} interval={0} angle={-12} textAnchor="end" height={60} />
            <YAxis tick={{ fill: "#172126", fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="seats" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={entry.party} fill={palette[index % palette.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
