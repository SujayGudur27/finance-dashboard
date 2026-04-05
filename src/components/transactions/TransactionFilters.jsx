import { Search, ChevronUp, ChevronDown, Plus, Download } from 'lucide-react';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions';

function exportCSV(transactions) {
  const header = 'Date,Description,Category,Type,Amount';
  const rows = transactions.map(t => `${t.date},${t.description},${t.category},${t.type},${t.amount}`);
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function exportJSON(transactions) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.json';
  a.click();
  URL.revokeObjectURL(url);
}

export default function TransactionFilters({ onAddClick }) {
  const { filters, setFilter, resetFilters, role } = useStore();
  const filteredTransactions = useFilteredTransactions();

  const hasActiveFilters = Object.values(filters).some(v => v !== '' && v !== 'all' && v !== 'date' && v !== 'desc');

  return (
    <div className="filters-row">
      {/* Search */}
      <div className="search-wrap">
        <Search size={15} />
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
          className="search-input"
        />
      </div>

      {/* Type Select */}
      <select
        value={filters.type}
        onChange={(e) => setFilter('type', e.target.value)}
        className="filter-select"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category Select */}
      <select
        value={filters.category}
        onChange={(e) => setFilter('category', e.target.value)}
        className="filter-select"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Date From */}
      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => setFilter('dateFrom', e.target.value)}
        className="filter-select"
      />

      {/* Date To */}
      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => setFilter('dateTo', e.target.value)}
        className="filter-select"
      />

      {/* Sort By */}
      <div style={{ display: 'flex', gap: '4px' }}>
        <select
          value={filters.sortBy}
          onChange={(e) => setFilter('sortBy', e.target.value)}
          className="filter-select"
        >
          <option value="date">Date</option>
          <option value="amount">Amount</option>
        </select>
        <button
          onClick={() => setFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
          className="btn btn-ghost btn-sm"
        >
          {filters.sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Reset Filters */}
      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="btn btn-danger btn-sm"
        >
          Reset Filters
        </button>
      )}

      {/* Add Transaction (Admin only) */}
      {role === 'admin' && (
        <button
          onClick={onAddClick}
          className="btn btn-primary btn-sm"
        >
          <Plus size={14} />
          Add Transaction
        </button>
      )}

      {/* Export Buttons */}
      {filteredTransactions.length > 0 && (
        <>
          <button
            onClick={() => exportCSV(filteredTransactions)}
            className="btn btn-ghost btn-sm"
          >
            <Download size={14} />
            CSV
          </button>
          <button
            onClick={() => exportJSON(filteredTransactions)}
            className="btn btn-ghost btn-sm"
          >
            <Download size={14} />
            JSON
          </button>
        </>
      )}
    </div>
  );
}