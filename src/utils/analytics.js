import { CATEGORY_COLORS } from '../data/mockData';
import { startOfMonth, endOfMonth, subMonths, format, isWithinInterval } from 'date-fns';

export function getSummary(transactions) {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const totalBalance = totalIncome - totalExpenses;
  const txCount = transactions.length;
  return { totalBalance, totalIncome, totalExpenses, txCount };
}

export function getMonthlyTrend(transactions) {
  const now = new Date();
  const trend = [];
  for (let i = 5; i >= 0; i--) {
    const monthStart = startOfMonth(subMonths(now, i));
    const monthEnd = endOfMonth(subMonths(now, i));
    const monthTx = transactions.filter(t => {
      const txDate = new Date(t.date);
      return isWithinInterval(txDate, { start: monthStart, end: monthEnd });
    });
    const income = monthTx.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expenses = monthTx.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expenses;
    trend.push({
      month: format(monthStart, 'MMM yyyy'),
      income,
      expenses,
      balance
    });
  }
  return trend;
}

export function getCategoryBreakdown(transactions) {
  const expenseTx = transactions.filter(t => t.type === 'expense');
  const categoryTotals = {};
  expenseTx.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  const totalExpenses = Object.values(categoryTotals).reduce((sum, v) => sum + v, 0);
  return Object.entries(categoryTotals).map(([category, amount]) => ({
    category,
    amount,
    percentage: Math.round((amount / totalExpenses) * 100),
    color: CATEGORY_COLORS[category] // assuming imported
  })).sort((a, b) => b.amount - a.amount);
}

export function getInsights(transactions) {
  const expenseTx = transactions.filter(t => t.type === 'expense');
  const incomeTx = transactions.filter(t => t.type === 'income');

  // Highest spending category
  const categoryTotals = {};
  expenseTx.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  const highestSpendingCategory = Object.entries(categoryTotals).reduce((max, [cat, amt]) => amt > max.amount ? { category: cat, amount: amt } : max, { category: '', amount: 0 });

  // Monthly comparison
  const now = new Date();
  const thisMonth = { start: startOfMonth(now), end: endOfMonth(now) };
  const lastMonth = { start: startOfMonth(subMonths(now, 1)), end: endOfMonth(subMonths(now, 1)) };
  const thisMonthExpenses = transactions.filter(t => t.type === 'expense' && isWithinInterval(new Date(t.date), thisMonth)).reduce((sum, t) => sum + t.amount, 0);
  const lastMonthExpenses = transactions.filter(t => t.type === 'expense' && isWithinInterval(new Date(t.date), lastMonth)).reduce((sum, t) => sum + t.amount, 0);
  const percentChange = lastMonthExpenses ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100 : 0;

  // Avg monthly expense (last 6 months)
  const sixMonthsAgo = subMonths(now, 6);
  const last6MonthsTx = transactions.filter(t => new Date(t.date) >= sixMonthsAgo && t.type === 'expense');
  const avgMonthlyExpense = last6MonthsTx.length ? last6MonthsTx.reduce((sum, t) => sum + t.amount, 0) / 6 : 0;

  // Biggest single expense
  const biggestExpense = expenseTx.reduce((max, t) => t.amount > max.amount ? t : max, { amount: 0 });

  // Top income source
  const incomeTotals = {};
  incomeTx.forEach(t => {
    incomeTotals[t.category] = (incomeTotals[t.category] || 0) + t.amount;
  });
  const topIncomeSource = Object.entries(incomeTotals).reduce((max, [cat, amt]) => amt > max.amount ? { category: cat, amount: amt } : max, { category: '', amount: 0 });

  return {
    highestSpendingCategory,
    monthlyComparison: { thisMonth: thisMonthExpenses, lastMonth: lastMonthExpenses, percentChange },
    avgMonthlyExpense,
    biggestSingleExpense: biggestExpense,
    topIncomeSource
  };
}