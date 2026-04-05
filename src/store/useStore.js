import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';

const useStore = create(persist((set, get) => ({
  // --- State ---
  transactions: mockTransactions,     // array
  role: 'viewer',                     // 'viewer' | 'admin'
  filters: {
    search: '',
    type: 'all',                      // 'all' | 'income' | 'expense'
    category: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date',                   // 'date' | 'amount'
    sortOrder: 'desc',
  },
  activeView: 'dashboard',            // 'dashboard' | 'transactions' | 'insights'

  // --- Actions ---
  setRole: (role) => set({ role }),
  setActiveView: (view) => set({ activeView: view }),
  setFilter: (key, value) => set(s => ({ filters: { ...s.filters, [key]: value } })),
  resetFilters: () => set({ filters: { search: '', type: 'all', category: 'all', dateFrom: '', dateTo: '', sortBy: 'date', sortOrder: 'desc' } }),

  addTransaction: (tx) => set(s => ({ transactions: [tx, ...s.transactions] })),
  updateTransaction: (id, updates) => set(s => ({
    transactions: s.transactions.map(t => t.id === id ? { ...t, ...updates } : t)
  })),
  deleteTransaction: (id) => set(s => ({
    transactions: s.transactions.filter(t => t.id !== id)
  })),
}), {
  name: 'finance-dashboard-store',
  partialize: (s) => ({ transactions: s.transactions, role: s.role }),
}));

export default useStore;