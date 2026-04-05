import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, defs as Defs } from 'recharts';
import { getMonthlyTrend } from '../../utils/analytics';
import { formatCurrency } from '../../utils/formatters';
import useStore from '../../store/useStore';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 14px',
        fontSize: '13px'
      }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '6px' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color, fontFamily: 'JetBrains Mono', fontSize: '13px' }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function BalanceTrendChart() {
  const { transactions } = useStore();
  const data = getMonthlyTrend(transactions);

  return (
    <div className="card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Balance Trend</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C55E" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={65} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: 'var(--text-secondary)' }} />
          <Area
            type="monotone"
            dataKey="income"
            stroke="#22C55E"
            strokeWidth={2}
            fill="url(#incomeGrad)"
            name="Income"
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#EF4444"
            strokeWidth={2}
            fill="url(#expenseGrad)"
            name="Expenses"
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#6366F1"
            strokeWidth={2}
            name="Net Balance"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}