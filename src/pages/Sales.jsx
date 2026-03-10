import { useState } from 'react';
import { Search } from 'lucide-react';
import { recentOrders } from '../data/mockData';

const Sales = ({ simulateExport }) => {
  const [salesSearch, setSalesSearch] = useState('');

  const filteredOrders = recentOrders.filter(order =>
    order.id.toLowerCase().includes(salesSearch.toLowerCase()) ||
    order.customer.toLowerCase().includes(salesSearch.toLowerCase()) ||
    order.status.toLowerCase().includes(salesSearch.toLowerCase()) ||
    order.amount.toLowerCase().includes(salesSearch.toLowerCase())
  );

  const statusClass = (status) => {
    if (status === 'Completed') return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800';
    if (status === 'Processing') return 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800';
    return 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-800';
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sales Transactions</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Review your recent orders and overall sales performance.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/30 dark:bg-slate-800/50">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Recent Orders</h2>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by ID, name, or status..."
                value={salesSearch}
                onChange={(e) => setSalesSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full transition-all bg-white dark:bg-slate-900 dark:text-white shadow-sm"
              />
            </div>
            <button
              onClick={() => simulateExport("Sales Data")}
              className="shrink-0 text-sm text-blue-700 dark:text-blue-400 font-bold whitespace-nowrap hover:bg-blue-50 dark:hover:bg-slate-700 px-3 py-2 rounded-lg transition-colors"
            >
              Export
            </button>
          </div>
        </div>

        {/* Table — horizontal scroll on small screens */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400 min-w-[520px]">
            <thead className="bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Order ID</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Customer</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden sm:table-cell">Date</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Amount</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 sm:px-6 py-4 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{order.id}</td>
                    <td className="px-4 sm:px-6 py-4 font-medium text-xs sm:text-sm">{order.customer}</td>
                    <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm hidden sm:table-cell">{order.date}</td>
                    <td className="px-4 sm:px-6 py-4 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{order.amount}</td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${statusClass(order.status)}`}>{order.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <Search className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                      <p>No orders found matching "<strong>{salesSearch}</strong>"</p>
                      <button onClick={() => setSalesSearch('')} className="text-blue-700 dark:text-blue-400 text-sm font-bold mt-2">Clear search</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;
