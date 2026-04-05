import { useState } from 'react';
import { Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions';
import useStore from '../../store/useStore';
import { formatDate, formatCurrency } from '../../utils/formatters';

const ITEMS_PER_PAGE = 15;

export default function TransactionTable({ onEdit, onDelete }) {
  const { transactions, role, setFilter, filters, resetFilters } = useStore();
  const filteredTransactions = useFilteredTransactions();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleSort = (sortBy) => {
    if (filters.sortBy === sortBy) {
      setFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setFilter('sortBy', sortBy);
      setFilter('sortOrder', 'desc');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      onDelete(id);
    }
  };

  if (filteredTransactions.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions found. Try adjusting your filters.</p>
        <button onClick={resetFilters} className="btn btn-primary" style={{ marginTop: '16px', margin: '0 auto' }}>
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="pagination-info">
        Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions
      </div>

      <div className="table-wrap" style={{ marginBottom: '16px' }}>
        <table>
          <thead>
            <tr>
              <th onClick={() => handleSort('date')} style={{ cursor: 'pointer' }}>
                Date {filters.sortBy === 'date' && (filters.sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th onClick={() => handleSort('amount')} style={{ cursor: 'pointer' }}>
                Amount {filters.sortBy === 'amount' && (filters.sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              {role === 'admin' && <th style={{ textAlign: 'center' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.map((tx) => (
              <tr key={tx.id}>
                <td>{formatDate(tx.date)}</td>
                <td>{tx.description}</td>
                <td>
                  <span className={`badge badge-${tx.type}`}>
                    {tx.category}
                  </span>
                </td>
                <td style={{ textTransform: 'capitalize' }}>{tx.type}</td>
                <td className={`amount-cell amount-${tx.type}`}>
                  {formatCurrency(tx.amount)}
                </td>
                {role === 'admin' && (
                  <td style={{ textAlign: 'center' }}>
                    <button 
                      onClick={() => onEdit(tx)} 
                      className="btn btn-ghost btn-sm"
                      style={{ marginRight: '4px' }}
                    >
                      <Pencil size={14} />
                    </button>
                    <button 
                      onClick={() => handleDelete(tx.id)} 
                      className="btn btn-danger btn-sm"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <div className="pagination-info">
            Page {currentPage} of {totalPages}
          </div>
          <div className="page-btns">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="page-btn"
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(1, Math.min(currentPage - 2 + i, totalPages - 4)) + i;
              return pageNum <= totalPages ? (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`page-btn ${pageNum === currentPage ? 'active' : ''}`}
                >
                  {pageNum}
                </button>
              ) : null;
            })}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="page-btn"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}