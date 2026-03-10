import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon, customColorClass }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2.5 rounded-xl ${customColorClass ? customColorClass : 'bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className={`flex items-center space-x-1 text-xs font-semibold px-2 py-1 rounded-full ${
        isPositive ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'
      }`}>
        {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
        <span>{change}</span>
      </div>
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">{title}</h3>
    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{value}</h2>
  </div>
);

export default StatCard;
