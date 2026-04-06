
import { create } from "zustand";
import { transactionsData } from "../data/mockData";

// 🔹 Load from localStorage or fallback to mock data
const loadTransactions = () => {
  const data = localStorage.getItem("transactions");
  return data ? JSON.parse(data) : transactionsData;
};

export const useStore = create((set) => ({
  transactions: loadTransactions(),

  role: "viewer",

  setRole: (role) => set({ role }),

  // ✅ SET TRANSACTIONS (with persistence)
  setTransactions: (updater) =>
    set((state) => {
      const updated =
        typeof updater === "function"
          ? updater(state.transactions)
          : updater;

      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),

  // ✅ ADD TRANSACTION
  addTransaction: (newTx) =>
    set((state) => {
      const updated = [newTx, ...state.transactions];
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),

  // ✅ DELETE TRANSACTION
  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),

  // ✅ EDIT TRANSACTION
  editTransaction: (updatedTx) =>
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === updatedTx.id ? updatedTx : t
      );
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),
}));

