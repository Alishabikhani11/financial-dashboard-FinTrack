
import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import Navbar from "../components/NavBar";
import TransactionModal from "../components/TransactionModal";
import {
  FaShoppingCart,
  FaUtensils,
  FaCar,
  FaHome,
  FaMoneyBillWave,
  FaFilm,
  FaHeartbeat,
  FaPlane,
  FaBook,
  FaWifi,
  FaGift,
  FaEdit,
  FaTrash,
  FaPlus,
  FaFileCsv,
} from "react-icons/fa";

// Map categories to icons
const getIcon = (category, color) => {
  const style = { color, fontSize: "1.75rem" };
  switch (category) {
    case "Food": return <FaUtensils style={style} />;
    case "Shopping": return <FaShoppingCart style={style} />;
    case "Transport": return <FaCar style={style} />;
    case "Rent": return <FaHome style={style} />;
    case "Entertainment": return <FaFilm style={style} />;
    case "Health": return <FaHeartbeat style={style} />;
    case "Travel": return <FaPlane style={style} />;
    case "Education": return <FaBook style={style} />;
    case "Bills": return <FaWifi style={style} />;
    case "Gift": return <FaGift style={style} />;
    default: return <FaMoneyBillWave style={style} />;
  }
};

const colors = [
  "#F87171",
  "#60A5FA",
  "#34D399",
  "#FBBF24",
  "#A78BFA",
  "#F472B6",
];

export default function Transactions() {
  const { transactions, role, deleteTransaction } = useStore();

  const [search, setSearch] = useState(localStorage.getItem("search") || "");
  const [categoryFilter, setCategoryFilter] = useState(localStorage.getItem("categoryFilter") || "all");
  const [typeFilter, setTypeFilter] = useState(localStorage.getItem("typeFilter") || "all");
  const [sort, setSort] = useState(localStorage.getItem("sort") || "latest");

  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => localStorage.setItem("search", search), [search]);
  useEffect(() => localStorage.setItem("categoryFilter", categoryFilter), [categoryFilter]);
  useEffect(() => localStorage.setItem("typeFilter", typeFilter), [typeFilter]);
  useEffect(() => localStorage.setItem("sort", sort), [sort]);

  let filtered = transactions.filter((t) => {
    return (
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === "all" || t.category === categoryFilter) &&
      (typeFilter === "all" || t.type === typeFilter)
    );
  });

  filtered.sort((a, b) =>
    sort === "latest"
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date)
  );

  const exportToCSV = () => {
    if (filtered.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = ["ID", "Type", "Category", "Amount", "Date", "Description"];

    const rows = filtered.map((t) => [
      t.id,
      t.type,
      t.category,
      t.amount,
      t.date,
      t.description,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((row) => row.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="
min-h-screen
bg-gray-100 text-black
dark:bg-gradient-to-br dark:from-[#0f172a] dark:via-[#0b2a3a] dark:to-[#063042]
dark:text-white
"> 
      <div className="relative z-10">
        <Navbar />

        <div className="px-4 md:px-8 py-8 flex justify-center">
          <div className="w-full max-w-[1400px] mx-auto">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
                Transactions
              </h1>

              <div className="flex flex-wrap gap-3">
                {role === "admin" && (
                  <button
                    onClick={() => {
                      setEditData(null);
                      setOpenModal(true);
                    }}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg text-white"
                  >
                    <FaPlus /> Add Transaction
                  </button>
                )}

                <button
                  onClick={exportToCSV}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-700 via-emerald-700 to-teal-700 px-4 py-2 rounded-lg text-white hover:opacity-90 transition-all duration-300"
                >
                  <FaFileCsv /> Export CSV
                </button>
              </div>
            </div>
<div className="bg-secondary p-4 sm:p-6 rounded-2xl border border-white/10 mb-10 overflow-hidden">
  
  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 w-full">

    {/* Search */}
    <div className="w-full min-w-0 overflow-hidden">
      <input
        placeholder="Search Transaction"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full min-w-0 max-w-full rounded-lg bg-[#0f172a] px-3 py-3 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>

    {/* Category */}
    <div className="w-full min-w-0 overflow-hidden">
      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="w-full min-w-0 max-w-full rounded-lg bg-[#0f172a] px-3 py-3 text-white border border-white/10"
      >
        <option value="all">All Categories</option>
        {[...new Set(transactions.map((t) => t.category))].map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>
    </div>

    {/* Sort */}
    <div className="w-full min-w-0 overflow-hidden">
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="w-full min-w-0 max-w-full rounded-lg bg-[#0f172a] px-3 py-3 text-white border border-white/10"
      >
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
      </select>
    </div>

    {/* Type */}
    <div className="w-full min-w-0 overflow-hidden">
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="w-full min-w-0 max-w-full rounded-lg bg-[#0f172a] px-3 py-3 text-white border border-white/10"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>

  </div>
</div>
            {/* Transactions */}
            <div className="flex flex-col gap-4">
              {filtered.length === 0 ? (
                <div className="text-center text-light/60 py-10 text-lg">
                  No transactions found
                </div>
              ) : (
                filtered.map((t, idx) => {
                  const color = colors[idx % colors.length];

                  return (
                    <div
                      key={t.id}
                      className="w-full bg-primary p-4 rounded-xl flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 border border-white/10"
                    >
                      <div className="flex gap-4 items-start">
                        <div className="p-3">
                          {getIcon(t.category, color)}
                        </div>

                        <div>
                          <p className="font-semibold text-lg sm:text-xl md:text-2xl" style={{ color }}>
                            {t.category}
                          </p>
                          <p className="text-sm sm:text-base lg:text-lg" style={{ color }}>
                            {t.description}
                          </p>
                          <p className="text-sm text-light/60">{t.date}</p>
                        </div>
                      </div>

                      <div className="flex flex-row sm:flex-col sm:items-end justify-between sm:justify-start gap-2 w-full sm:w-auto">
                        <p
                          className="font-bold text-lg sm:text-xl md:text-2xl"
                          style={{
                            color: t.type === "income" ? "#34D399" : "#F87171",
                          }}
                        >
                          {t.type === "income" ? "+" : "-"}₹{t.amount}
                        </p>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            t.type === "income"
                              ? "bg-green-600"
                              : "bg-red-600"
                          } text-white`}
                        >
                          {t.type.toUpperCase()}
                        </span>

                        {role === "admin" && (
                          <div className="flex gap-3 mt-2">
                            <FaEdit
                              onClick={() => {
                                setEditData(t);
                                setOpenModal(true);
                              }}
                              className="cursor-pointer text-blue-400"
                            />
                            <FaTrash
                              onClick={() => {
                                if (window.confirm("Delete this transaction?")) {
                                  deleteTransaction(t.id);
                                }
                              }}
                              className="cursor-pointer text-red-400"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        </div>
      </div>

      <TransactionModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        editData={editData}
      />
    </div>
  );
}
