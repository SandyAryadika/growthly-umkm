import { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { aiInsights } from '../data/mockData';

const AIInsights = () => {
  const [insightSearch, setInsightSearch] = useState('');

  const filteredInsights = aiInsights.filter(insight =>
    insight.title.toLowerCase().includes(insightSearch.toLowerCase()) ||
    insight.description.toLowerCase().includes(insightSearch.toLowerCase()) ||
    insight.type.toLowerCase().includes(insightSearch.toLowerCase())
  );

  const typeBadgeClass = (type) => {
    if (type === 'warning') return 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400';
    if (type === 'opportunity') return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400';
    if (type === 'optimization') return 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400';
    return 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
  };

  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-500">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-blue-100 dark:bg-blue-900/50 rounded-xl shrink-0">
            <Sparkles className="w-5 h-5 text-blue-800 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">AI Growth Recommendations</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium hidden sm:block">Personalized, data-driven insights to scale your business.</p>
          </div>
        </div>
        <div className="relative w-full sm:w-60">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter insights..."
            value={insightSearch}
            onChange={(e) => setInsightSearch(e.target.value)}
            className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full bg-white dark:bg-slate-900 dark:text-white shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredInsights.length > 0 ? (
          filteredInsights.map((insight) => (
            <div key={insight.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-md transition-all group">
              <span className={`self-start px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-3 ${typeBadgeClass(insight.type)}`}>
                {insight.type}
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{insight.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed flex-1">{insight.description}</p>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 border-dashed">
            <p className="text-slate-500 dark:text-slate-400 font-bold">No insights match your search.</p>
            <button onClick={() => setInsightSearch('')} className="text-blue-700 dark:text-blue-400 font-bold text-sm mt-2">Clear filter</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;
