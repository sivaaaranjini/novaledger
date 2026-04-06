import React from 'react';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRole } from '../../context/RoleContext';

const SummaryCards = ({ data }) => {
  const { formatAmount } = useRole();
  const cards = [
    {
      title: 'Total Balance',
      value: formatAmount(data.totalBalance),
      trend: data.balanceTrend,
      icon: Wallet,
      color: 'indigo'
    },
    {
      title: 'Monthly Income',
      value: formatAmount(data.monthlyIncome),
      trend: data.incomeTrend,
      icon: TrendingUp,
      color: 'emerald'
    },
    {
      title: 'Monthly Expenses',
      value: formatAmount(data.monthlyExpenses),
      trend: data.expenseTrend,
      icon: TrendingDown,
      color: 'rose'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        const isPositive = card.trend > 0;
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className="glass rounded-3xl p-6 dark:bg-slate-900/40 dark:border-slate-800 shadow-sm border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-${card.color}-100/50 dark:bg-${card.color}-900/20`}>
                <Icon className={`w-6 h-6 text-${card.color}-600 dark:text-${card.color}-400`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(card.trend)}%
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.title}</p>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{card.value}</h2>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
