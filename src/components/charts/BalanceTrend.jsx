import React, { useState, useEffect, useRef } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useRole } from '../../context/RoleContext';

const CustomTooltip = ({ active, payload, label }) => {
  const { formatAmount } = useRole();
  if (active && payload && payload.length) {
    return (
      <div className="glass p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 shadow-xl">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        <p className="text-sm font-bold text-slate-900 dark:text-white">
          {formatAmount(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

const BalanceTrend = ({ data }) => {
  const { currency, currencies } = useRole();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="h-[300px] w-full bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />;

  const chartData = data || [
    { month: 'Jan', balance: 0 },
    { month: 'Feb', balance: 0 }
  ];

  const symbol = currencies?.[currency]?.symbol || '$';

  return (
    <div className="w-full h-full min-h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#94a3b8' }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              tickFormatter={(value) => `${symbol}${value/1000}k`}
              width={45}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorBalance)" 
            />
          </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceTrend;
