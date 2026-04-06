import React, { useState } from 'react';
import { Menu, X, TrendingUp, LayoutDashboard, Receipt, ShieldCheck, ShieldAlert, Sun, Moon, Lock, LogOut } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AdminVerifyModal from '../auth/AdminVerifyModal';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const MobileHeader = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const { role, logoutAdmin, theme, toggleTheme, currency, setCurrency } = useRole();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
  ];

  return (
    <header className="lg:hidden sticky top-0 z-50 glass border-b dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
            <TrendingUp className="text-white w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">NovaLedger</span>
        </div>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-600 dark:text-slate-400"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="p-4 space-y-4 bg-white dark:bg-slate-900 border-t dark:border-slate-800 animate-in slide-in-from-top duration-300">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                    activeTab === item.id 
                      ? "bg-primary text-white shadow-md shadow-primary/20" 
                      : "text-slate-600 dark:text-slate-400"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
          
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-widest font-mono">Current Theme</span>
                <span className="text-sm font-bold text-slate-800 dark:text-white capitalize">{theme} Mode</span>
              </div>
              <button
                onClick={toggleTheme}
                className="p-3 rounded-2xl bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-400 shadow-sm border border-slate-200 dark:border-slate-600"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-widest font-mono">Access Level</span>
                {role === 'Admin' ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                )}
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">{role}</span>
            </div>
            {role === 'Admin' ? (
              <button
                onClick={() => {
                  logoutAdmin();
                  setIsOpen(false);
                }}
                className="w-full py-3 flex items-center justify-center gap-2 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-xl text-xs font-bold shadow-sm border border-rose-100 dark:border-rose-900/40"
              >
                <LogOut className="w-4 h-4" />
                Logout Admin
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsVerifyModalOpen(true);
                  setIsOpen(false);
                }}
                className="w-full py-3 flex items-center justify-center gap-2 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-primary/20"
              >
                <Lock className="w-4 h-4" />
                Login to Admin
              </button>
            )}

            <div className="pt-4 mt-4 border-t dark:border-slate-700">
              <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-2 tracking-widest font-mono">Currency</span>
              <div className="grid grid-cols-5 gap-2">
                {['USD', 'EUR', 'GBP', 'INR', 'JPY'].map((curr) => (
                  <button
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={cn(
                      "py-1.5 rounded-lg text-[10px] font-bold border transition-all",
                      currency === curr 
                        ? "bg-primary border-primary text-white shadow-sm" 
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                    )}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <AdminVerifyModal 
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
      />
    </header>
  );
};

export default MobileHeader;
