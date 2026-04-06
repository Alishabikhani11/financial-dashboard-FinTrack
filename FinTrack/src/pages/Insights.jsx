

import { useStore } from "../store/useStore";
import { useMemo } from "react";
import Navbar from "../components/NavBar";
import InsightCard from "../components/cards/InsightCard";
import { FaChartBar, FaWallet, FaArrowUp, FaArrowDown } from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const Insights = () => {
  const { transactions } = useStore();

  const insights = useMemo(() => {
    if (!transactions || transactions.length === 0) return null;

    const categoryTotals = {};
    const monthTotals = {};

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t) => {
      if (t.type === "expense") {
        categoryTotals[t.category] =
          (categoryTotals[t.category] || 0) + t.amount;
        totalExpense += t.amount;
      } else {
        totalIncome += t.amount;
      }

      const month = t.date.slice(0, 7);

      if (!monthTotals[month]) {
        monthTotals[month] = { income: 0, expense: 0, transactionsCount: 0 };
      }

      monthTotals[month][t.type] += t.amount;
      monthTotals[month].transactionsCount += 1;
    });

    const [topCategory, topAmount] =
      Object.entries(categoryTotals).length > 0
        ? Object.entries(categoryTotals).reduce((max, curr) =>
            curr[1] > max[1] ? curr : max
          )
        : ["N/A", 0];

    const savings = totalIncome - totalExpense;
    const savingsRate = totalIncome
      ? ((savings / totalIncome) * 100).toFixed(1)
      : 0;

    const sortedMonths = Object.keys(monthTotals).sort();

    let trend = 0;
    if (sortedMonths.length >= 2) {
      const last = monthTotals[sortedMonths.at(-1)].expense;
      const prev = monthTotals[sortedMonths.at(-2)].expense;
      trend = prev ? (((last - prev) / prev) * 100).toFixed(1) : 0;
    }

    const mostActiveMonth =
      Object.entries(monthTotals).length > 0
        ? Object.entries(monthTotals).reduce((max, curr) =>
            curr[1].transactionsCount > max[1].transactionsCount ? curr : max
          )[0]
        : "N/A";

    const monthlyData = sortedMonths.map((month) => ({
      month,
      income: monthTotals[month].income,
      expense: monthTotals[month].expense,
    }));

    return {
      totalIncome,
      totalExpense,
      savings,
      savingsRate,
      trend,
      topCategory,
      topAmount,
      categoryTotals,
      monthlyData,
      mostActiveMonth,
    };
  }, [transactions]);

  if (!insights) {
    return <div className="p-6 text-gray-400">No data</div>;
  }

  return (
<div className="
min-h-screen
bg-gray-100 text-black
dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
dark:text-white
">      <Navbar />

      <div className="p-6 space-y-6">
        {/* HEADER */}
        <div>
                        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-600 bg-clip-text text-transparent">
                                          Financial Insights</h1>
          <p className="text-gray-400">
            Analyze your spending patterns and financial health
          </p>
        </div>

        {/* ================= TOP CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <InsightCard
            icon={<FaChartBar />}
            title="TOP SPENDING CATEGORY"
            subtitle={insights.topCategory}
            value={`₹${insights.topAmount.toLocaleString()} • ${(
              (insights.topAmount / insights.totalExpense) *
              100
            ).toFixed(1)}%`}
            color="text-white"
          />

          <InsightCard
            icon={<FaWallet />}
            title="SAVINGS RATE"
            subtitle={`${insights.savingsRate}%`}
            value={
              insights.savingsRate > 50
                ? "Excellent saving habits!"
                : insights.savingsRate > 20
                ? "👍 Good savings rate"
                : "⚠️ Try to save more"
            }
            color="text-green-400"
          />

          <InsightCard
            icon={<FaArrowUp />}
            title="MONTH VS MONTH"
            subtitle={`${insights.trend > 0 ? "+" : ""}${insights.trend}%`}
            value={
              insights.trend > 0
                ? "Expenses increased"
                : "Expenses decreased"
            }
            color={
              insights.trend > 0 ? "text-red-400" : "text-green-400"
            }
          />

          <InsightCard
            icon={<FaArrowDown />}
            title="AVG. MONTHLY SPEND"
            subtitle={`₹${(
              insights.totalExpense / insights.monthlyData.length
            ).toFixed(0)}`}
            value={`Income ₹${(
              insights.totalIncome / insights.monthlyData.length
            ).toFixed(0)}`}
            color="text-yellow-400"
          />
        </div>

        {/* ================= LOWER GRID ================= */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* LEFT: CATEGORY BARS */}
<div className="bg-[#020617] p-6 rounded-xl border border-white/10">            <div className="mb-6">
              <h2 className="text-lg font-semibold">
                Top Expense Categories
              </h2>
              <p className="text-sm text-gray-400">
                Where your money goes
              </p>
            </div>

            <div className="space-y-4">
              {Object.entries(insights.categoryTotals)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([cat, amt], i) => {
                  const percent =
                    (amt / insights.totalExpense) * 100;

                  const colors = [
                    "bg-purple-500",
                    "bg-yellow-400",
                    "bg-orange-400",
                    "bg-blue-400",
                    "bg-green-400",
                  ];

                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-sm text-gray-300 mb-1">
                        <span>{cat}</span>
                        <span>₹{amt.toLocaleString()}</span>
                      </div>

                      <div className="w-full h-3 bg-gray-800 rounded">
                        <div
                          className={`h-3 rounded ${colors[i]}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* RIGHT: BAR CHART */}
<div className="bg-[#020617] p-6 rounded-xl border border-white/10">            <div className="mb-6">
              <h2 className="text-lg font-semibold">
                Monthly Comparison
              </h2>
              <p className="text-sm text-gray-400">
                Income vs Expenses per month
              </p>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
  <BarChart data={insights.monthlyData}>

    {/* ✅ GRADIENT DEFINITIONS */}
    <defs>
      <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4ade80" />   {/* light green */}
        <stop offset="100%" stopColor="#166534" /> {/* dark green */}
      </linearGradient>

      <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f55d5d" />   {/* light red */}
        <stop offset="100%" stopColor="#7f1d1d" /> {/* dark red */}
      </linearGradient>
    </defs>

    <CartesianGrid stroke="#1f3b4d" strokeDasharray="3 3" />

   <XAxis
  dataKey="month"
  stroke="#94a3b8"
  tickFormatter={(m) => {
    const monthNumber = parseInt(m.slice(5), 10);
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return monthNames[monthNumber - 1] || m;
  }}
/>

    <YAxis stroke="#94a3b8" />

    <Tooltip
      contentStyle={{
        backgroundColor: "#020617",
        border: "1px solid #1f2937",
        borderRadius: "8px",
      }}
      formatter={(value) => `₹${value.toLocaleString()}`}
    />

    <Legend />

    {/* 💚 Gradient Income */}
    <Bar
      dataKey="income"
      fill="url(#incomeGradient)"
      radius={[6, 6, 0, 0]}
    />

    {/* ❤️ Gradient Expense */}
    <Bar
      dataKey="expense"
      fill="url(#expenseGradient)"
      radius={[6, 6, 0, 0]}
    />

  </BarChart>
</ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Insights;