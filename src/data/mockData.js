import { subMonths, subDays, format } from 'date-fns';

export const CATEGORIES = [
  'Food & Dining', 'Transport', 'Shopping', 'Entertainment',
  'Health', 'Utilities', 'Salary', 'Freelance', 'Investment', 'Rent'
];

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment'];
const EXPENSE_CATEGORIES = CATEGORIES.filter(c => !INCOME_CATEGORIES.includes(c));

export const CATEGORY_COLORS = {
  'Food & Dining': '#F43F5E',
  'Transport': '#10B981',
  'Shopping': '#D4AF37',
  'Entertainment': '#8B5CF6',
  'Health': '#EF4444',
  'Utilities': '#6B7280',
  'Salary': '#10B981',
  'Freelance': '#3B82F6',
  'Investment': '#F59E0B',
  'Rent': '#EC4899'
};

export const CATEGORY_ICONS = {
  'Food & Dining': 'Utensils',
  'Transport': 'Car',
  'Shopping': 'ShoppingBag',
  'Entertainment': 'Film',
  'Health': 'Heart',
  'Utilities': 'Zap',
  'Salary': 'Briefcase',
  'Freelance': 'Code',
  'Investment': 'TrendingUp',
  'Rent': 'Home'
};

// Generate 60 transactions
const generateTransactions = () => {
  const transactions = [];
  const now = new Date();
  const sixMonthsAgo = subMonths(now, 6);

  for (let i = 0; i < 60; i++) {
    const randomDays = Math.floor(Math.random() * 180); // 0 to 180 days ago
    const date = subDays(now, randomDays);
    const isIncome = Math.random() < 0.3; // 30% income
    const category = isIncome
      ? INCOME_CATEGORIES[Math.floor(Math.random() * INCOME_CATEGORIES.length)]
      : EXPENSE_CATEGORIES[Math.floor(Math.random() * EXPENSE_CATEGORIES.length)];
    const amount = isIncome
      ? Math.floor(Math.random() * 50000) + 10000 // 10k to 60k
      : Math.floor(Math.random() * 5000) + 100; // 100 to 5100
    const descriptions = {
      'Food & Dining': ['Grocery shopping', 'Restaurant dinner', 'Coffee shop', 'Fast food'],
      'Transport': ['Gas station', 'Uber ride', 'Bus ticket', 'Car maintenance'],
      'Shopping': ['Online purchase', 'Clothing store', 'Electronics', 'Home goods'],
      'Entertainment': ['Movie tickets', 'Concert', 'Streaming subscription', 'Games'],
      'Health': ['Pharmacy', 'Doctor visit', 'Gym membership', 'Medical bill'],
      'Utilities': ['Electricity bill', 'Water bill', 'Internet', 'Phone bill'],
      'Salary': ['Monthly salary', 'Bonus payment', 'Overtime pay'],
      'Freelance': ['Project payment', 'Consulting fee', 'Design work'],
      'Investment': ['Dividend payment', 'Stock sale', 'Interest income'],
      'Rent': ['Monthly rent', 'Rent payment']
    };
    const desc = descriptions[category][Math.floor(Math.random() * descriptions[category].length)];

    transactions.push({
      id: crypto.randomUUID(),
      date: format(date, 'yyyy-MM-dd'),
      description: desc,
      amount,
      type: isIncome ? 'income' : 'expense',
      category
    });
  }

  // Sort by date desc
  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const mockTransactions = generateTransactions();