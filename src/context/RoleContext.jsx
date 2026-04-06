import React, { createContext, useContext, useState, useEffect } from 'react';

const RoleContext = createContext();

export const currencies = {
  USD: { symbol: '$', name: 'USD', rate: 1 },
  EUR: { symbol: '€', name: 'EUR', rate: 0.92 },
  GBP: { symbol: '£', name: 'GBP', rate: 0.79 },
  INR: { symbol: '₹', name: 'INR', rate: 83.35 },
  JPY: { symbol: '¥', name: 'JPY', rate: 151.60 },
};

export const RoleProvider = ({ children }) => {
  const [role, setRoleState] = useState(() => {
    // Using sessionStorage so Admin role resets when tab is closed
    return sessionStorage.getItem('user-role') || 'Viewer';
  });

  const [isVerified, setIsVerified] = useState(() => {
    return sessionStorage.getItem('admin-verified') === 'true';
  });

  const [theme, setTheme] = useState(() => {
    if (localStorage.getItem('theme')) return localStorage.getItem('theme');
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('user-currency') || 'USD';
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('is-authenticated') === 'true';
  });

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('user-profile');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    sessionStorage.setItem('user-role', role);
    if (role === 'Viewer') {
      sessionStorage.removeItem('admin-verified');
      setIsVerified(false);
    }
  }, [role]);

  useEffect(() => {
    sessionStorage.setItem('admin-verified', isVerified);
  }, [isVerified]);

  useEffect(() => {
    localStorage.setItem('user-currency', currency);
  }, [currency]);

  useEffect(() => {
    sessionStorage.setItem('is-authenticated', isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('user-profile', JSON.stringify(user));
    } else {
      sessionStorage.removeItem('user-profile');
    }
  }, [user]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const verifyAdmin = (passcode) => {
    // Simple passcode for demonstration: 1234
    if (passcode === '1234') {
      setIsVerified(true);
      setRoleState('Admin');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setRoleState('Viewer');
    setIsVerified(false);
  };

  const loginUser = (username, password) => {
    // For demonstration, any login works
    setIsAuthenticated(true);
    setUser({ name: username, plan: username.toLowerCase() === 'admin' ? 'Admin Plan' : 'Free Plan' });
    
    // Auto-elevate to Admin if the username is 'admin'
    if (username.toLowerCase() === 'admin') {
      setIsVerified(true);
      setRoleState('Admin');
    } else {
      setRoleState('Viewer');
      setIsVerified(false);
    }
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    setUser(null);
    setRoleState('Viewer');
    setIsVerified(false);
  };

  const formatAmount = (amount) => {
    const activeCurrency = currencies[currency] || currencies.USD;
    return `${activeCurrency.symbol}${parseFloat(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getCurrencySymbol = () => currencies[currency]?.symbol || '$';

  return (
    <RoleContext.Provider value={{ 
      role, 
      isVerified,
      verifyAdmin,
      logoutAdmin,
      theme, 
      toggleTheme, 
      currency, 
      setCurrency, 
      formatAmount,
      getCurrencySymbol,
      currencies,
      isAuthenticated,
      user,
      loginUser,
      logoutUser
    }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
