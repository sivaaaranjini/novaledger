import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';
import { summaryData, balanceHistory, categoricalSpending, transactions } from '../data/mockData';
import BalanceTrend from '../components/charts/BalanceTrend';
import SpendingBreakdown from '../components/charts/SpendingBreakdown';
import SummaryCards from '../components/dashboard/SummaryCards';
import { useRole } from '../context/RoleContext';
import { motion } from 'framer-motion';
import AddUserModal from '../components/admin/AddUserModal';
import SystemSettingsModal from '../components/admin/SystemSettingsModal';
import TaxDocumentModal from '../components/admin/TaxDocumentModal';

const Dashboard = () => {
  const { role, formatAmount, user } = useRole();
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isSystemSettingsModalOpen, setIsSystemSettingsModalOpen] = useState(false);
  const [isTaxDocumentModalOpen, setIsTaxDocumentModalOpen] = useState(false);
  
  // Calculate some simple insights with safety checks
  const highestSpending = (categoricalSpending && categoricalSpending.length > 0)
    ? categoricalSpending.reduce((prev, current) => (prev.value > current.value) ? prev : current)
    : { name: 'N/A', value: 0 };

  const handleDownloadReport = () => {
    try {
      const headers = ['ID,Date,Description,Amount,Category,Type'];
      const csvData = transactions.map(txn => {
        // Wrap strings in quotes to handle commas within descriptions
        return `${txn.id},${txn.date},"${txn.description || ''}",${txn.amount},${txn.category},${txn.type}`;
      });
      const csvContent = [...headers, ...csvData].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Financial_Report.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating report:', error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Financial Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, {user?.name || 'User'}. Here's what's happening with your money.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleDownloadReport}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm transition-all"
          >
            Download Report
          </button>
          {role === 'Admin' && (
            <div className="relative">
              <button 
                onClick={() => setIsQuickActionsOpen(!isQuickActionsOpen)}
                className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
              >
                <Zap className="w-4 h-4 fill-current" />
                Quick Actions
              </button>
              
              {isQuickActionsOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
                  <div className="py-1">
                    <button 
                      onClick={() => { setIsAddUserModalOpen(true); setIsQuickActionsOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      Add New User
                    </button>
                    <button 
                      onClick={() => { setIsSystemSettingsModalOpen(true); setIsQuickActionsOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      System Settings
                    </button>
                    <button 
                      onClick={() => { setIsTaxDocumentModalOpen(true); setIsQuickActionsOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors border-t border-slate-100 dark:border-slate-700"
                    >
                      Generate Tax Docs
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Summary Cards */}
      <SummaryCards data={summaryData} />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-3xl p-6 dark:bg-slate-900/40 dark:border-slate-800 shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Balance Trend</h3>
            <select className="bg-transparent text-sm font-medium text-slate-500 dark:text-slate-400 focus:outline-none cursor-pointer">
              <option>Last 6 Months</option>
              <option>Last 12 Months</option>
            </select>
          </div>
          <div className="h-80 w-full min-h-[320px]">
            <BalanceTrend data={balanceHistory} />
          </div>
        </div>

        <div className="glass rounded-3xl p-6 dark:bg-slate-900/40 dark:border-slate-800 shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Spending Breakdown</h3>
          <div className="h-64 w-full min-h-[256px]">
            <SpendingBreakdown data={categoricalSpending} />
          </div>
          <div className="mt-6 space-y-3">
            {categoricalSpending.slice(0, 3).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-white">{formatAmount(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Financial Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/20">
            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center mb-4">
              <ArrowUpRight className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-white">Highest Spending</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              You spent the most on <span className="font-bold text-indigo-600 dark:text-indigo-400">{highestSpending.name}</span> this month ({formatAmount(highestSpending.value)}).
            </p>
          </div>
          
          <div className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mb-4">
              <TrendingDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-white">Monthly Comparison</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
               Your expenses are <span className="font-bold text-emerald-600 dark:text-emerald-400">2.1% lower</span> than last month. Great job!
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center mb-4">
              <Wallet className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-white">Savings Goal</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              You've saved <span className="font-bold text-slate-800 dark:text-white">{formatAmount(5159)}</span> this year. 64% of your annual goal.
            </p>
          </div>
        </div>
      </section>

      <AddUserModal 
        isOpen={isAddUserModalOpen} 
        onClose={() => setIsAddUserModalOpen(false)} 
      />
      <SystemSettingsModal 
        isOpen={isSystemSettingsModalOpen} 
        onClose={() => setIsSystemSettingsModalOpen(false)} 
      />
      <TaxDocumentModal 
        isOpen={isTaxDocumentModalOpen} 
        onClose={() => setIsTaxDocumentModalOpen(false)} 
      />
    </motion.div>
  );
};

export default Dashboard;
