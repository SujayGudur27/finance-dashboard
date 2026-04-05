import { useMemo } from 'react';
import useStore from '../store/useStore';

export function useFilteredTransactions() {
  const { transactions, filters } = useStore();

  return useMemo(() => {
    let filtered = transactions;

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)
      );
    }

    // Type
    if (filters.type !== 'all') {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    // Category
    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    // Date From
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter(t => new Date(t.date) >= fromDate);
    }

    // Date To
    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      filtered = filtered.filter(t => new Date(t.date) <= toDate);
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal, bVal;
      if (filters.sortBy === 'date') {
        aVal = new Date(a.date);
        bVal = new Date(b.date);
      } else {
        aVal = a.amount;
        bVal = b.amount;
      }
      if (filters.sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  }, [transactions, filters]);
}