export const summaryData = {
  totalBalance: 45231.89,
  monthlyIncome: 8400.00,
  monthlyExpenses: 3240.50,
  balanceTrend: 12.5, // % change
  incomeTrend: 4.2,
  expenseTrend: -2.1,
};

export const transactions = [
  { id: 1, date: '2024-03-28', amount: 120.50, category: 'Groceries', type: 'expense', description: 'Whole Foods Market' },
  { id: 2, date: '2024-03-27', amount: 3500.00, category: 'Salary', type: 'income', description: 'Tech Corp Inc' },
  { id: 3, date: '2024-03-26', amount: 45.00, category: 'Entertainment', type: 'expense', description: 'Netflix Subscription' },
  { id: 4, date: '2024-03-25', amount: 89.99, category: 'Shopping', type: 'expense', description: 'Amazon.com' },
  { id: 5, date: '2024-03-24', amount: 15.40, category: 'Dining', type: 'expense', description: 'Starbucks Coffee' },
  { id: 6, date: '2024-03-23', amount: 1500.00, category: 'Freelance', type: 'income', description: 'Project Alpha' },
  { id: 7, date: '2024-03-22', amount: 200.00, category: 'Utilities', type: 'expense', description: 'Electric Bill' },
  { id: 8, date: '2024-03-21', amount: 35.00, category: 'Transport', type: 'expense', description: 'Uber Ride' },
  { id: 9, date: '2024-03-20', amount: 1200.00, category: 'Rent', type: 'expense', description: 'Apt 4B Payment' },
  { id: 10, date: '2024-03-19', amount: 50.00, category: 'Groceries', type: 'expense', description: 'Local Deli' },
];

export const balanceHistory = [
  { name: 'Oct', balance: 32000 },
  { name: 'Nov', balance: 35000 },
  { name: 'Dec', balance: 33000 },
  { name: 'Jan', balance: 38000 },
  { name: 'Feb', balance: 42000 },
  { name: 'Mar', balance: 45231 },
];

export const categoricalSpending = [
  { name: 'Groceries', value: 850, color: '#6366f1' },
  { name: 'Rent', value: 1200, color: '#818cf8' },
  { name: 'Entertainment', value: 350, color: '#10b981' },
  { name: 'Transport', value: 450, color: '#ef4444' },
  { name: 'Dining', value: 390, color: '#f59e0b' },
];
