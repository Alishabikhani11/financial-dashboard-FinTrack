

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useStore } from "../../store/useStore";

const LineChartComponent = () => {
  const { transactions } = useStore();

  // SORT BY DATE
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  // GROUP BY MONTH
  const monthlyData = {};

  sorted.forEach((t) => {
    const month = new Date(t.date).toLocaleString("en-IN", {
      month: "short",
    });

    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        income: 0,
        expense: 0,
      };
    }

    if (t.type === "income") {
      monthlyData[month].income += t.amount;
    } else {
      monthlyData[month].expense += t.amount;
    }
  });

  const data = Object.values(monthlyData);

  return (
    <div className="w-full h-full"> {/* ✅ IMPORTANT: no fixed height */}
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 20, left: 20, bottom: 10 }} // ✅ balanced spacing
        >
          {/* X Axis */}
          <XAxis
            dataKey="month"
            stroke="#94A3B8"
            tick={{ fontSize: 12 }}
          />

          {/* Y Axis */}
          <YAxis
            stroke="#94A3B8"
            tickFormatter={(value) => `₹${value}`}
            width={60} // ✅ prevents label overflow
          />

          {/* Tooltip */}
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
            }}
            formatter={(value, name) => [`₹ ${value}`, name]}
          />

          {/* Income Line */}
          <Line
            type="monotone"
            dataKey="income"
            stroke="#22C55E"
            strokeWidth={3}
            dot={{ r: 3 }}
          />

          {/* Expense Line */}
          <Line
            type="monotone"
            dataKey="expense"
            stroke="#EF4444"
            strokeWidth={3}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;