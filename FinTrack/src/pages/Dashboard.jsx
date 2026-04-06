
import Navbar from "../components/NavBar";

import { useStore } from "../store/useStore";
import { calculateSummary } from "../utils/helpers";
import SummaryCard from "../components/cards/SummaryCard";
import LineChartComponent from "../components/charts/LineChartComponent";
import PieChartComponent from "../components/charts/PieChartComponent";

import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaPiggyBank,
} from "react-icons/fa";

import { motion } from "framer-motion";

const Dashboard = () => {
  const { transactions } = useStore();
  const { income, expenses, balance } = calculateSummary(transactions);

  // PIE CHART DATA
  const expenseTransactions = transactions.filter((t) => t.type === "expense");
  const categoryMap = {};
  expenseTransactions.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const chartData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  return (
    <div
      className="
      min-h-screen
      bg-gray-100 text-black
      dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
      dark:text-white
      overflow-x-hidden
    "
    >
      <div className="relative z-10">
        <Navbar />

        <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          
          {/* Page Animation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Heading */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-2">
              Welcome Back, Alisha
            </h1>

            <p className="text-light/60 mb-6 sm:mb-10 text-sm sm:text-lg">
              Take Control of Your Finances
            </p>

            {/* Summary Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              <SummaryCard
                title="TOTAL BALANCE"
                amount={balance}
                icon={<FaWallet />}
                gradient="from-purple-500 to-pink-500"
              />
              <SummaryCard
                title="TOTAL INCOME"
                amount={income}
                icon={<FaArrowUp />}
                gradient="from-green-400 to-emerald-500"
              />
              <SummaryCard
                title="TOTAL EXPENSES"
                amount={expenses}
                icon={<FaArrowDown />}
                gradient="from-red-500 to-pink-500"
              />
              <SummaryCard
                title="NET SAVINGS"
                amount={balance}
                icon={<FaPiggyBank />}
                gradient="from-yellow-400 to-amber-500"
              />
            </motion.div>

            {/* Charts Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12"
            >
              {/* Line Chart */}
              <div className="bg-secondary border border-white/10 p-4 sm:p-6 rounded-2xl w-full">
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4">
                  Financial Trend
                </h2>
                <div className="w-full h-[220px] sm:h-[300px] md:h-[350px]">
                  <LineChartComponent />
                </div>
              </div>

              {/* Pie Chart */}
              <div className="bg-secondary border border-white/10 p-4 sm:p-6 rounded-2xl w-full">
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4">
                  Expenses by Category
                </h2>
                <div className="w-full h-[220px] sm:h-[300px] md:h-[350px]">
                  <PieChartComponent data={chartData} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;