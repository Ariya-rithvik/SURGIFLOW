
import React from 'react';

interface VitalCardProps {
  label: string;
  value: string | number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  trend?: 'up' | 'down' | 'stable';
}

export const VitalCard: React.FC<VitalCardProps> = ({ label, value, unit, status, trend }) => {
  const statusColors = {
    normal: 'text-emerald-400 border-emerald-900/50 bg-emerald-900/10',
    warning: 'text-amber-400 border-amber-900/50 bg-amber-900/10',
    critical: 'text-red-500 border-red-900/50 bg-red-900/20 critical-pulse'
  };

  const trendIcon = {
    up: '↑',
    down: '↓',
    stable: '→'
  };

  return (
    <div className={`p-4 rounded-xl border-2 transition-all duration-500 ${statusColors[status]}`}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-bold uppercase tracking-wider opacity-70">{label}</span>
        {trend && <span className="text-sm font-bold">{trendIcon[trend]}</span>}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold mono">{value}</span>
        <span className="text-sm opacity-60 font-medium">{unit}</span>
      </div>
    </div>
  );
};
