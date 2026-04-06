import React, { useState, useEffect, useRef } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from 'recharts';
import { useRole } from '../../context/RoleContext';

const CustomTooltip = ({ active, payload }) => {
  const { formatAmount } = useRole();
  if (active && payload && payload.length) {
    return (
      <div className="glass p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 shadow-xl">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{payload[0].name}</p>
        <p className="text-sm font-bold text-slate-900 dark:text-white">
          {formatAmount(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

const SpendingBreakdown = ({ data }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const chartData = data || [
    { name: 'N/A', value: 1, color: '#94a3b8' }
  ];

  if (!isMounted) return <div className="h-[300px] w-full bg-slate-100 dark:bg-slate-800 animate-pulse rounded-full" />;

  return (
    <div className="w-full h-full min-h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<CustomTooltip />} />
          <Pie
            data={chartData}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          <Legend verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingBreakdown;
