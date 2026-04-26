// src/components/CustomerTypePieChart.jsx

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#3B82F6", "#10B981"]; // 新規:青 / 既存:緑

// ¥Mフォーマット
const formatCurrency = (value) => {
  return `¥${(value / 1000000).toFixed(1)}M`;
};

function CustomerTypePieChart({ data }) {
  return (
    <div className="p-4 bg-white shadow rounded h-80">
      <h2 className="text-sm text-gray-500 mb-2">
        新規 vs 既存（売上比率）
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => formatCurrency(value)}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CustomerTypePieChart;