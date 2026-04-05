import { ArrowUp, ArrowDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import useStore from '../../store/useStore';
import { getInsights, getMonthlyTrend } from '../../utils/analytics';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '8px 12px'
      }}>
        <p style={{ color: 'var(--text-primary)', fontWeight: '500', fontSize: '12px' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color, fontSize: '12px' }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function InsightsPanel() {
  const { transactions } = useStore();
  const insights = getInsights(transactions);
  const trend = getMonthlyTrend(transactions);

  const ratio = insights.monthlyComparison.thisMonth && insights.monthlyComparison.lastMonth
    ? (insights.monthlyComparison.thisMonth / (insights.monthlyComparison.thisMonth + insights.monthlyComparison.lastMonth)) * 100
    : 0;

  return (
    <div className="insights-grid">
      {/* Highest Spending Category */}
      <div className="card">
        <h3 className="card-title">Highest Spending Category</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: 'var(--bg-elevated)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{insights.highestSpendingCategory.category}</span>
          </div>
          <div>
            <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-primary)' }}>{insights.highestSpendingCategory.category}</p>
            <p style={{ fontSize: '18px', fontWeight: '600', color: 'var(--accent)' }}>{formatCurrency(insights.highestSpendingCategory.amount)}</p>
          </div>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>This category represents the largest portion of your expenses.</p>
      </div>

      {/* Monthly Comparison */}
      <div className="card">
        <h3 className="card-title">Monthly Comparison</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          {insights.monthlyComparison.percentChange < 0 ? (
            <ArrowDown size={24} style={{ color: 'var(--green)' }} />
          ) : (
            <ArrowUp size={24} style={{ color: 'var(--red)' }} />
          )}
          <div>
            <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-primary)' }}>
              {Math.abs(insights.monthlyComparison.percentChange).toFixed(1)}%
            </p>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {insights.monthlyComparison.percentChange < 0 ? 'Less' : 'More'} spending this month
            </p>
          </div>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          Compared to last month: {formatCurrency(insights.monthlyComparison.thisMonth)} vs {formatCurrency(insights.monthlyComparison.lastMonth)}
        </p>
      </div>

      {/* Average Monthly Expense */}
      <div className="card">
        <h3 className="card-title">Average Monthly Expense</h3>
        <p style={{ fontSize: '24px', fontWeight: '600', color: 'var(--accent)', marginBottom: '12px' }}>{formatCurrency(insights.avgMonthlyExpense)}</p>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Based on the last 6 months of data.</p>
      </div>

      {/* Biggest Single Expense */}
      <div className="card">
        <h3 className="card-title">Biggest Single Expense</h3>
        <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '8px' }}>{insights.biggestSingleExpense.description}</p>
        <p style={{ fontSize: '18px', fontWeight: '600', color: 'var(--accent)', marginBottom: '8px' }}>{formatCurrency(insights.biggestSingleExpense.amount)}</p>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>{insights.biggestSingleExpense.date}</p>
        <span className="badge badge-expense">{insights.biggestSingleExpense.category}</span>
      </div>

      {/* Top Income Source */}
      <div className="card">
        <h3 className="card-title">Top Income Source</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: 'var(--bg-elevated)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{insights.topIncomeSource.category}</span>
          </div>
          <div>
            <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-primary)' }}>{insights.topIncomeSource.category}</p>
            <p style={{ fontSize: '18px', fontWeight: '600', color: 'var(--accent)' }}>{formatCurrency(insights.topIncomeSource.amount)}</p>
          </div>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Your primary source of income.</p>
      </div>

      {/* Expense vs Income Ratio */}
      <div className="card">
        <h3 className="card-title">Expense vs Income Ratio</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${Math.min(ratio, 100)}%` }}
          />
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          {ratio.toFixed(1)}% of your income goes to expenses.
        </p>
      </div>

      {/* Monthly Bar Chart */}
      <div style={{ gridColumn: '1 / -1' }} className="card">
        <h3 className="card-title">Monthly Income vs Expenses</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={trend}>
            <defs>
              <linearGradient id="incomeBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--green)" />
                <stop offset="100%" stopColor="var(--green)" stopOpacity={0.3} />
              </linearGradient>
              <linearGradient id="expenseBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--red)" />
                <stop offset="100%" stopColor="var(--red)" stopOpacity={0.3} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} tickFormatter={formatCurrency} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="income" fill="url(#incomeBar)" name="Income" />
            <Bar dataKey="expenses" fill="url(#expenseBar)" name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}