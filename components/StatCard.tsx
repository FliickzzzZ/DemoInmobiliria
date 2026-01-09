
import React from 'react';
import { KPI } from '../types';
import { Users, TrendingUp, TrendingDown, AlertCircle, Circle, ArrowRight } from 'lucide-react';

export const StatCard: React.FC<{ kpi: KPI }> = ({ kpi }) => {
  // Determine color/icon based on type
  const getIcon = () => {
    switch (kpi.iconType) {
      case 'viable': return <Circle className="text-emerald-500" size={24} />;
      case 'complex': return <Circle className="text-amber-500" size={24} />;
      case 'spam': return <AlertCircle className="text-red-500" size={24} />;
      default: return <Users className="text-blue-500" size={24} />;
    }
  };

  const isPositive = kpi.trend >= 0;

  return (
    <div className="bg-white dark:bg-galaxy-card p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-galaxy-border hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
          {getIcon()}
        </div>
        {kpi.trend !== 0 && (
          <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'}`}>
            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(kpi.trend)}%
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-1">{kpi.value}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{kpi.title}</p>
      </div>
    </div>
  );
};
