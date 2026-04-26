// src/components/TopCustomersBarChart.jsx

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const formatCurrency = (value) => {
  return `¥${(value / 1000000).toFixed(1)}M`;
};

function TopCustomersBarChart({ data }) {
  return (
    <div className="p-4 bg-white shadow rounded h-80">
      <h2 className="text-sm text-gray-500 mb-2">顧客TOP5（売上）</h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="customer" />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip formatter={(value) => formatCurrency(value)} />

          <Bar dataKey="totalSales">
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.customerType === "new" ? "#3B82F6" : "#10B981"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TopCustomersBarChart;