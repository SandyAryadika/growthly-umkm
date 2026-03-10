import { useState } from 'react';
import { Search, Loader2, Link2, Unlink2 } from 'lucide-react';
import { initialIntegrations } from '../data/mockData';

const Integrations = () => {
  const [integrations, setIntegrations] = useState(initialIntegrations);
  const [loadingIntegrationId, setLoadingIntegrationId] = useState(null);
  const [integrationCategory, setIntegrationCategory] = useState('All');
  const [search, setSearch] = useState('');

  const toggleConnection = (id) => {
    setLoadingIntegrationId(id);
    setTimeout(() => {
      setIntegrations(integrations.map(int => int.id === id ? { ...int, isConnected: !int.isConnected } : int));
      setLoadingIntegrationId(null);
    }, 1000);
  };

  const filteredIntegrations = integrations.filter(int =>
    (integrationCategory === 'All' || int.category === integrationCategory) &&
    (int.name.toLowerCase().includes(search.toLowerCase()) || int.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header row */}
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">App Integrations</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Connect Growthly with your favorite tools to sync data automatically.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search integrations..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full bg-white dark:bg-slate-900 dark:text-white shadow-sm" />
          </div>
          {/* Category tabs */}
          <div className="flex space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl overflow-x-auto shrink-0">
            {['All', 'E-commerce', 'Marketing', 'Finance'].map(cat => (
              <button
                key={cat}
                onClick={() => setIntegrationCategory(cat)}
                className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  integrationCategory === cat
                    ? 'bg-white dark:bg-slate-700 text-blue-800 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
        {filteredIntegrations.length > 0 ? filteredIntegrations.map(integration => (
          <div key={integration.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex flex-col p-5 lg:p-6">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-xl shadow-inner ${
                integration.isConnected ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' : 'bg-slate-50 dark:bg-slate-700 text-slate-400'
              }`}>
                {integration.name.charAt(0)}
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center ${
                integration.isConnected ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              }`}>
                {integration.isConnected && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>}
                {integration.isConnected ? 'Connected' : 'Not Connected'}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-0.5">{integration.name}</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-2">{integration.category}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed flex-1 mb-5">{integration.description}</p>
            <button
              onClick={() => toggleConnection(integration.id)}
              disabled={loadingIntegrationId === integration.id}
              className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center border ${
                loadingIntegrationId === integration.id
                  ? 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-400 cursor-not-allowed'
                  : integration.isConnected
                    ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-800'
                    : 'bg-blue-800 dark:bg-blue-600 border-blue-800 dark:border-blue-600 text-white hover:bg-blue-900 dark:hover:bg-blue-700 shadow-sm shadow-blue-200 dark:shadow-none'
              }`}
            >
              {loadingIntegrationId === integration.id ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
              ) : integration.isConnected ? (
                <><Unlink2 className="w-4 h-4 mr-2" /> Disconnect</>
              ) : (
                <><Link2 className="w-4 h-4 mr-2" /> Connect</>
              )}
            </button>
          </div>
        )) : (
          <div className="col-span-full text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 border-dashed">
            <p className="text-slate-500 dark:text-slate-400 font-bold">No integrations match your search.</p>
            <button onClick={() => { setSearch(''); setIntegrationCategory('All'); }} className="text-blue-700 text-sm font-bold mt-2">Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Integrations;
