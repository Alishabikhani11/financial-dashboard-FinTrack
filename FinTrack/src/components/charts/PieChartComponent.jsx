import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b", "#a855f7"];

const PieChartComponent = ({ data = [] }) => {
  // ✅ prevent crash
  if (!data.length) {
    return (
      <div className="flex items-center justify-center h-full text-light/60">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="110%">
      <PieChart>
      <Pie
  data={data}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  outerRadius="80%"  // 👈 slightly smaller
  innerRadius="40%"
  paddingAngle={2}
  labelLine={true}
  label={({ name, percent }) =>
    `${name} (${(percent * 100).toFixed(0)}%)`
  }
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        {/* ✅ FIXED TOOLTIP */}
        <Tooltip
          contentStyle={{
            backgroundColor: "#1f2937",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
          }}
          labelStyle={{ color: "#9ca3af" }}
          itemStyle={{ color: "#fff" }}
        />

      </PieChart>
    </ResponsiveContainer>
  );
};

export default PieChartComponent;