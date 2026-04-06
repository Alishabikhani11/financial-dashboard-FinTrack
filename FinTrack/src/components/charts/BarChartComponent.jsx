import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useStore } from "../../store/useStore";

const BarChartComponent = () => {
  const { transactions } = useStore();

  // Group by date
  const map = {};

  transactions.forEach((t) => {
    if (!map[t.date]) {
      map[t.date] = { date: t.date, income: 0, expense: 0 };
    }

    if (t.type === "income") {
      map[t.date].income += t.amount;
    } else {
      map[t.date].expense += t.amount;
    }
  });

  const data = Object.values(map);

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="date" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />

          <Tooltip
            contentStyle={{
              backgroundColor: "#0F2A36",
              border: "none",
              borderRadius: "10px",
            }}
          />

          <Legend />

          <Bar dataKey="income" fill="#00D1B2" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expense" fill="#EF4444" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;