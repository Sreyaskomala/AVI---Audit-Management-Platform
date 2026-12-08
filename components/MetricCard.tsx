import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'primary' | 'warning' | 'danger' | 'success';
  onClick?: () => void;
}

const colorClasses = {
  primary: 'border-l-4 border-sky-500',
  warning: 'border-l-4 border-amber-500',
  danger: 'border-l-4 border-rose-500',
  success: 'border-l-4 border-emerald-500',
};

const iconBgClasses = {
  primary: 'bg-sky-50 dark:bg-sky-500/15 border-sky-100 dark:border-sky-400/20',
  warning: 'bg-amber-50 dark:bg-amber-500/15 border-amber-100 dark:border-amber-400/20',
  danger: 'bg-rose-50 dark:bg-rose-500/15 border-rose-100 dark:border-rose-400/20',
  success: 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-100 dark:border-emerald-400/20',
};

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, color, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20 ${colorClasses[color]} flex items-center justify-between transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:border-sky-300 dark:hover:border-sky-400/40' : ''
      }`}
    >
      <div>
        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-xl border ${iconBgClasses[color]}`}>{icon}</div>
    </div>
  );
};

export default MetricCard;
