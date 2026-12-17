"use client";

import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "JUL", entradas: 0, saidas: 0 },
  { month: "AGO", entradas: 0, saidas: 0 },
  { month: "SET", entradas: 0, saidas: 0 },
  { month: "OUT", entradas: 0, saidas: 0 },
  { month: "NOV", entradas: 8700, saidas: 2400 },
  { month: "DEZ", entradas: 0, saidas: 0 },
];

export default function FinancialChart() {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-semibold">Entradas e saídas</h2>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}

          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={true}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: "#6b7280" }}
             />
            <YAxis
              tick={{ fontSize: 10, fill: "#6b7280" }}
              tickFormatter={(value) =>
                value >= 1000 ? `${value / 1000}k` : value
              }
            />
            <Tooltip />
            <Legend
              verticalAlign="top"
              align="left"
              iconType="circle"
              iconSize={8}
              height={40}
              wrapperStyle={{
                fontSize: 10,
                paddingLeft: "50px"}}
            />
            <Area
              type="monotone"
              dataKey="entradas"
              stroke="#15803d"
              fill="#15803d"
              fillOpacity={0.2}
              dot={{ r: 3, fill: "#15803d" }}
            />

            <Line
              type="monotone"
              dataKey="saidas"
              stroke="#9ca3af"
              dot={{ r: 3, fill: "#9ca3af" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}