
import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { FaTimes } from "react-icons/fa";

export default function TransactionModal({ isOpen, onClose, editData }) {
  const { addTransaction, editTransaction, transactions } = useStore();

  const [form, setForm] = useState({
    id: null,
    type: "expense",
    description: "",
    amount: "",
    date: "",
    category: "Food",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    } else {
      setForm({
        id: null,
        type: "expense",
        description: "",
        amount: "",
        date: "",
        category: "Food",
      });
    }
  }, [editData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!form.description || !form.amount || !form.date) {
      alert("Please fill all fields");
      return;
    }

    if (editData) {
      editTransaction({
        ...form,
        amount: Number(form.amount),
      });
    } else {
      const newId =
        transactions.length > 0
          ? Math.max(...transactions.map((t) => t.id)) + 1
          : 1;

      addTransaction({
        ...form,
        id: newId,
        amount: Number(form.amount),
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-[#0F1B2A] w-[420px] p-6 rounded-2xl border border-white/10 shadow-2xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">
            {editData ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <FaTimes
            onClick={onClose}
            className="cursor-pointer text-white/60 hover:text-white"
          />
        </div>

        {/* Toggle */}
        <div className="flex bg-[#1A2A3A] rounded-xl p-1 mb-5">
          <button
            onClick={() => setForm({ ...form, type: "expense" })}
            className={`flex-1 py-2 rounded-lg text-sm font-medium ${
              form.type === "expense"
                ? "bg-red-500 text-white"
                : "text-white/60"
            }`}
          >
            Expense
          </button>
          <button
            onClick={() => setForm({ ...form, type: "income" })}
            className={`flex-1 py-2 rounded-lg text-sm font-medium ${
              form.type === "income"
                ? "bg-green-500 text-white"
                : "text-white/60"
            }`}
          >
            Income
          </button>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-3">
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="bg-[#1A2A3A] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="number"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
            className="bg-[#1A2A3A] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
            className="bg-[#1A2A3A] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
          />

          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="bg-[#1A2A3A] text-white p-3 rounded-lg outline-none"
          >
            <option>Food</option>
            <option>Shopping</option>
            <option>Transport</option>
            <option>Rent</option>
            <option>Entertainment</option>
            <option>Health</option>
            <option>Travel</option>
            <option>Education</option>
            <option>Bills</option>
            <option>Gift</option>
            <option>Salary</option>
            <option>Freelance</option>
            <option>Investments</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 border border-white/20 py-2 rounded-lg text-white hover:bg-white/10"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 py-2 rounded-lg text-white font-medium hover:opacity-90"
          >
            {editData ? "Update" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}