import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  TrendingUp, 
  User, 
  Settings, 
  LogOut,
  Moon,
  Sun,
  ShieldCheck,
  ShieldAlert,
  ChevronDown,
  Lock
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AdminVerifyModal from '../auth/AdminVerifyModal';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { role, logoutAdmin, isVerified, theme, toggleTheme, currency, setCurrency, user, logoutUser } = useRole();
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
  ];

  return (
    <aside className="w-64 glass hidden lg:flex flex-col h-screen sticky top-0 border-r dark:border-slate-800 transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">NovaLedger</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  activeTab === item.id 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <Icon className={cn("w-5 h-5", activeTab === item.id ? "text-white" : "group-hover:text-primary")} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-4">
        {/* Role & Currency Selection */}
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 font-mono">Access Level</span>
              {role === 'Admin' ? (
                <ShieldCheck className="w-3.5 h-3.5 text-accent animate-pulse" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              )}
            </div>
            {role === 'Admin' ? (
              <button
                onClick={logoutAdmin}
                className="w-full py-2 px-3 flex items-center justify-between bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-600 transition-all shadow-sm group"
              >
                <span className="text-xs font-bold">Admin Mode</span>
                <LogOut className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ) : (
              <button
                onClick={() => setIsVerifyModalOpen(true)}
                className="w-full py-2 px-3 flex items-center justify-between bg-primary text-white rounded-xl hover:bg-primary-dark transition-all shadow-md shadow-primary/20 group"
              >
                <span className="text-xs font-bold uppercase tracking-wider">Unlock Admin</span>
                <Lock className="w-3 h-3 group-hover:animate-bounce" />
              </button>
            )}
            {role === 'Admin' && isVerified && (
              <p className="text-[9px] text-emerald-500 font-bold mt-1.5 flex items-center gap-1">
                <ShieldCheck className="w-2.5 h-2.5" />
                Verified Secure Session
              </p>
            )}
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 block mb-2 font-mono text-right">Preferred Currency</span>
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full py-2 px-3 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 transition-all shadow-sm text-xs font-bold appearance-none cursor-pointer outline-none focus:ring-1 focus:ring-primary/20"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="INR">INR (₹)</option>
                <option value="JPY">JPY (¥)</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            onClick={toggleTheme}
            className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary transition-all shadow-sm border border-slate-200 dark:border-slate-800"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <div className="flex-1 flex items-center gap-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden group">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-800 dark:text-white truncate">{user?.name || 'User'}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate font-medium">{user?.plan || 'Free Plan'}</p>
            </div>
            <button 
              onClick={logoutUser}
              title="Sign Out"
              className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <AdminVerifyModal 
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
      />
    </aside>
  );
};

export default Sidebar;
