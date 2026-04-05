import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { getCategoryBreakdown, getSummary } from '../../utils/analytics';
import { formatCurrency } from '../../utils/formatters';
import useStore from '../../store/useStore';

export default function SpendingBreakdownChart() {
  const { transactions } = useStore();
  const breakdown = getCategoryBreakdown(transactions);
  const { totalExpenses } = getSummary(transactions);

  if (breakdown.length === 0) {
    return (
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '320px' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          <p>No expense data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="chart-header">
        <div className="chart-title">Spending Breakdown</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: '0 0 auto', width: '200px', height: '200px' }}>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={breakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                dataKey="amount"
                startAngle={90}
                endAngle={-270}
              >
                {breakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
            Total Expenses
          </div>
          <div style={{ fontSize: '22px', fontWeight: 600, marginBottom: '12px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-primary)' }}>
            {formatCurrency(totalExpenses)}
          </div>
          {breakdown.map((item) => (
            <div key={item.category} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', paddingBottom: '6px', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    flexShrink: 0
                  }}
                />
                <span style={{ color: 'var(--text-secondary)' }}>{item.category}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>
                  {item.percentage}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}