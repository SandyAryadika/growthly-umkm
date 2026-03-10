import { useState } from 'react';
import { Search, Receipt } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Activity } from 'lucide-react';
import { cashflowData6Months, cashflowDataYear, expenseCategories, recentTransactions } from '../data/mockData';

const Financials = ({ isDarkMode, simulateExport }) => {
  const [financialSearch, setFinancialSearch] = useState('');
  const [financialChartFilter, setFinancialChartFilter] = useState('6months');

  const filteredTransactions = recentTransactions.filter(txn =>
    txn.description.toLowerCase().includes(financialSearch.toLowerCase()) ||
    txn.id.toLowerCase().includes(financialSearch.toLowerCase()) ||
    txn.category.toLowerCase().includes(financialSearch.toLowerCase())
  );

  const currentFinancialData = financialChartFilter === '6months' ? cashflowData6Months : cashflowDataYear;
  const chartW = 800;
  const chartH = 220;
  const maxFinancialValue = Math.max(...currentFinancialData.map(d => Math.max(d.income, d.expense)));
  const yAxisMax = Math.ceil(maxFinancialValue / 5000) * 5000;
  const numItems = currentFinancialData.length;
  const groupWidth = chartW / numItems;
  const barWidth = financialChartFilter === '6months' ? 28 : 14;
  const gap = financialChartFilter === '6months' ? 8 : 4;

  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Financials & Cashflow</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Track your income, monitor expenses, and maintain a healthy profit margin.</p>
        </div>
        <button
          onClick={() => simulateExport("Financial Report")}
          className="self-start sm:self-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center"
        >
          <Receipt className="w-4 h-4 mr-2" /> Download Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Balance"      value="$34,250" change="+8.4%"  isPositive={true}  icon={Wallet}          customColorClass="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" />
        <StatCard title="Income (MTD)"       value="$21,000" change="+12.5%" isPositive={true}  icon={ArrowUpCircle}   customColorClass="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" />
        <StatCard title="Expenses (MTD)"     value="$12,500" change="+2.1%"  isPositive={false} icon={ArrowDownCircle} customColorClass="bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400" />
        <StatCard title="Net Margin"         value="40.4%"   change="+3.2%"  isPositive={true}  icon={Activity}        customColorClass="bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400" />
      </div>

      {/* Bar Chart */}
      <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">
          <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white">Income vs Expense</h2>
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-blue-900 dark:bg-blue-500 mr-2"></span> Income</div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-blue-300 mr-2"></span> Expense</div>
            <select
              value={financialChartFilter}
              onChange={(e) => setFinancialChartFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm rounded-lg px-2.5 py-1.5 outline-none text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <option value="6months">Last 6 Months</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>

        {/* Chart — horizontal scroll on mobile */}
        <div className="w-full overflow-x-auto">
          <div className="relative" style={{ minWidth: '380px', height: '280px' }}>
            <div className="absolute inset-0 flex" style={{ paddingBottom: '40px' }}>
              <div className="flex flex-col justify-between text-xs text-slate-400 dark:text-slate-500 font-bold pr-3 h-full shrink-0">
                <span>${yAxisMax.toLocaleString()}</span>
                <span>${(yAxisMax / 2).toLocaleString()}</span>
                <span>$0</span>
              </div>
              <div className="flex-1 relative">
                <div className="absolute inset-0 flex flex-col justify-between pb-0 pointer-events-none">
                  <div className="w-full border-t border-slate-200 dark:border-slate-700 border-dashed"></div>
                  <div className="w-full border-t border-slate-200 dark:border-slate-700 border-dashed"></div>
                  <div className="w-full border-t border-slate-200 dark:border-slate-700 border-dashed"></div>
                </div>
                <div className="absolute inset-0">
                  <svg viewBox={`0 0 ${chartW} ${chartH}`} preserveAspectRatio="none" className="w-full h-full overflow-visible">
                    {currentFinancialData.map((data, index) => {
                      const xCenter = (index * groupWidth) + (groupWidth / 2);
                      const xInc = xCenter - barWidth - (gap / 2);
                      const xExp = xCenter + (gap / 2);
                      const hInc = Math.max((data.income / yAxisMax) * chartH, 4);
                      const yInc = chartH - hInc;
                      const hExp = Math.max((data.expense / yAxisMax) * chartH, 4);
                      const yExp = chartH - hExp;
                      return (
                        <g key={index} className="group cursor-pointer">
                          <rect x={xCenter - (groupWidth/2)} y={0} width={groupWidth} height={chartH} fill="transparent" />
                          <rect x={xInc} y={yInc} width={barWidth} height={hInc} fill={isDarkMode ? '#3b82f6' : '#1e3a8a'} rx="4" className="transition-all duration-300 group-hover:opacity-80" />
                          <rect x={xExp} y={yExp} width={barWidth} height={hExp} fill="#93c5fd" rx="4" className="transition-all duration-300 group-hover:opacity-80" />
                          <text x={xCenter} y={chartH + 24} textAnchor="middle" fill={isDarkMode ? '#94a3b8' : '#64748b'} fontSize="13" fontWeight="600">{data.month}</text>
                          <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                            <rect x={xInc + barWidth/2 - 24} y={yInc - 28} width="48" height="20" fill={isDarkMode ? '#3b82f6' : '#1e3a8a'} rx="4" />
                            <text x={xInc + barWidth/2} y={yInc - 14} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">${(data.income/1000).toFixed(1)}k</text>
                            <rect x={xExp + barWidth/2 - 24} y={yExp - 28} width="48" height="20" fill="#93c5fd" rx="4" />
                            <text x={xExp + barWidth/2} y={yExp - 14} textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="bold">${(data.expense/1000).toFixed(1)}k</text>
                          </g>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expense + Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white mb-5">Operating Expenses</h2>
          <div className="space-y-4">
            {expenseCategories.map((category, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors text-xs sm:text-sm">{category.name}</span>
                  <div className="text-right">
                    <span className="text-slate-900 dark:text-white font-bold mr-1.5 text-xs sm:text-sm">{category.amount}</span>
                    <span className="text-slate-400 text-xs font-medium hidden sm:inline">({category.percentage}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div className={`h-2 rounded-full ${category.color} group-hover:opacity-80 transition-all duration-500`} style={{ width: `${category.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/30 dark:bg-slate-800/50">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h2>
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search transactions..." value={financialSearch} onChange={(e) => setFinancialSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full transition-all bg-white dark:bg-slate-900 dark:text-white shadow-sm" />
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400 min-w-[480px]">
              <thead className="bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-100 dark:border-slate-700">
                <tr>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Description</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden sm:table-cell">Category</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs text-right">Amount</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs text-right hidden md:table-cell">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                {filteredTransactions.length > 0 ? filteredTransactions.map((txn, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 sm:px-6 py-4">
                      <span className="font-bold text-slate-900 dark:text-white block text-xs sm:text-sm">{txn.description}</span>
                      <span className="text-xs text-slate-400 font-medium">{txn.date} • {txn.id}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 font-medium text-xs sm:text-sm hidden sm:table-cell">{txn.category}</td>
                    <td className={`px-4 sm:px-6 py-4 font-bold text-right text-xs sm:text-sm ${txn.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>{txn.amount}</td>
                    <td className="px-4 sm:px-6 py-4 text-right hidden md:table-cell">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${txn.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' : 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800'}`}>{txn.status}</span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                      <div className="flex flex-col items-center space-y-2">
                        <Search className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                        <p>No transactions found.</p>
                        <button onClick={() => setFinancialSearch('')} className="text-blue-700 text-sm font-bold">Clear search</button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Financials;
