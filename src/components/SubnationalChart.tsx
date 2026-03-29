"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface CountyDataPoint {
  county: string;
  value: number;
  year: number;
}

interface SubnationalChartProps {
  data: CountyDataPoint[];
  unit: string;
  color?: string;
  benchmark?: number;
  benchmarkLabel?: string;
  height?: number;
}

export function SubnationalChart({
  data,
  unit,
  color = "#2563eb",
  benchmark,
  benchmarkLabel = "State Average",
  height = 400,
}: SubnationalChartProps) {
  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-gray-400"
        style={{ height }}
      >
        No county-level data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 5, right: 20, left: 100, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          type="number"
          tick={{ fontSize: 11 }}
          tickFormatter={(v) => `${v}`}
          label={{
            value: unit,
            position: "bottom",
            style: { fontSize: 11, fill: "#6b7280" },
          }}
        />
        <YAxis
          type="category"
          dataKey="county"
          tick={{ fontSize: 10 }}
          width={95}
        />
        <Tooltip
          formatter={(value) => [
            `${Number(value).toFixed(1)} ${unit}`,
            "Value",
          ]}
        />
        <Bar dataKey="value" fill={color} radius={[0, 2, 2, 0]} />
        {benchmark !== undefined && (
          <ReferenceLine
            x={benchmark}
            stroke="#ef4444"
            strokeDasharray="5 5"
            label={{
              value: benchmarkLabel,
              position: "top",
              style: { fontSize: 10, fill: "#ef4444" },
            }}
          />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}
