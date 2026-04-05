import { Wallet, TrendingUp, TrendingDown, Receipt } from 'lucide-react';
import useStore from '../../store/useStore';
import { getSummary, getMonthlyTrend } from '../../utils/analytics';
import { formatCurrency } from '../../utils/formatters';

const cards = [
  { key: 'balance', title: 'Total Balance', icon: Wallet, className: 'balance' },
  { key: 'income', title: 'Total Income', icon: TrendingUp, className: 'income' },
  { key: 'expenses', title: 'Total Expenses', icon: TrendingDown, className: 'expense' },
  { key: 'transactions', title: 'Transactions', icon: Receipt, className: 'count' },
];

export default function SummaryCards() {
  const { transactions } = useStore();
  const summary = getSummary(transactions);
  const trend = getMonthlyTrend(transactions);

  const getChange = (key) => {
    if (trend.length < 2) return null;
    const current = summary[key];
    const previous = trend[trend.length - 2][key === 'totalIncome' ? 'income' : key === 'totalExpenses' ? 'expenses' : key];
    if (previous === 0) return null;
    const change = ((current - previous) / previous) * 100;
    return change;
  };

  const formatValue = (key, value) => {
    if (key === 'txCount') return value;
    return formatCurrency(value);
  };

  return (
    <div className="summary-grid">
      {cards.map((card, index) => {
        const value = summary[card.key === 'balance' ? 'totalBalance' : card.key === 'income' ? 'totalIncome' : card.key === 'expenses' ? 'totalExpenses' : 'txCount'];
        const change = getChange(card.key === 'balance' ? 'totalBalance' : card.key === 'income' ? 'totalIncome' : card.key === 'expenses' ? 'totalExpenses' : null);
        const isPositive = change > 0;

        return (
          <div 
            key={card.key}
            className={`card card-sm summary-card ${card.className} fade-up fade-up-${index + 1}`}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div>
                <div className="summary-label">{card.title}</div>
                <div className="summary-value">{formatValue(card.key, value)}</div>
                {change !== null && (
                  <div className="summary-change" style={{ color: isPositive ? '#22C55E' : '#EF4444' }}>
                    {isPositive ? '+' : ''}{change.toFixed(1)}%
                  </div>
                )}
              </div>
              <div className="summary-icon">
                <card.icon />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}