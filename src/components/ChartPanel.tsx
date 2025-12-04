"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface LineDataPoint {
  name: string;
  revenue: number;
}

interface BarDataPoint {
  name: string;
  value: number;
}

interface PieDataPoint {
  name: string;
  value: number;
  [key: string]: string | number; // <-- Required by Recharts
}

const data: {
  line: LineDataPoint[];
  bar: BarDataPoint[];
  pie: PieDataPoint[];
} = {
  line: [
    { name: "Mon", revenue: 400 },
    { name: "Tue", revenue: 800 },
    { name: "Wed", revenue: 600 },
    { name: "Thu", revenue: 900 },
    { name: "Fri", revenue: 700 },
  ],
  bar: [
    { name: "Electronics", value: 400 },
    { name: "Clothing", value: 300 },
    { name: "Others", value: 200 },
  ],
  pie: [
    { name: "Google", value: 50 },
    { name: "Direct", value: 30 },
    { name: "Social", value: 20 },
  ],
};

const COLORS: string[] = ["#0088FE", "#00C49F", "#FFBB28"];

export default function ChartPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      {/* Line Chart */}
      <div className="bg-blue dark:bg-blue-600 p-4 rounded-2xl shadow">
        <h4 className="mb-2 font-medium">Revenue Over Time</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data.line}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="bg-blue dark:bg-blue-600 p-4 rounded-2xl shadow">
        <h4 className="mb-2 font-medium">Top Categories</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data.bar}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-blue dark:bg-blue-600 p-4 rounded-2xl shadow">
        <h4 className="mb-2 font-medium">Traffic Sources</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data.pie}
              dataKey="value"
              nameKey="name"
              outerRadius={70}
              label
            >
              {data.pie.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
