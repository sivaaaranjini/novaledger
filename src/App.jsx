import React, { useState, useEffect } from 'react';
import { RoleProvider, useRole } from './context/RoleContext';
import Sidebar from './components/layout/Sidebar';
import MobileHeader from './components/layout/MobileHeader';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Login from './pages/Login';

function AppContent() {
  const { theme, isAuthenticated } = useRole();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <MobileHeader activeTab={activeTab} setActiveTab={setActiveTab} />
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' ? <Dashboard /> : <Transactions />}
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <RoleProvider>
      <AppContent />
    </RoleProvider>
  );
}

export default App;
