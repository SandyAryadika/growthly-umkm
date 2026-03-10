import { useState } from 'react';
import { ChevronRight, Package, Sparkles } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import {
  statsData,
  revenueDistribution7Days,
  revenueDistributionMonth,
  revenueDistributionYear,
  salesByCategory,
  topProducts,
  aiInsights,
} from '../data/mockData';

const Dashboard = ({ isDarkMode, simulateExport }) => {
  const [revenueFilter, setRevenueFilter] = useState('7days');
  const [isChartLoading, setIsChartLoading] = useState(false);

  const handleChartFilterChange = (e) => {
    setIsChartLoading(true);
    setRevenueFilter(e.target.value);
    setTimeout(() => setIsChartLoading(false), 800);
  };

  const currentRevenueData =
    revenueFilter === '7days' ? revenueDistribution7Days :
    revenueFilter === 'month' ? revenueDistributionMonth : revenueDistributionYear;

  const totalRevenue = currentRevenueData.reduce((acc, curr) => acc + curr.value, 0);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  let cumulativeValue = 0;

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Welcome back, Sarah! 👋</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm font-medium">Here is what's happening with your store today.</p>
        </div>
        <button
          onClick={() => simulateExport("Main Report")}
          className="self-start sm:self-auto bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-blue-200 dark:shadow-none flex items-center space-x-2"
        >
          <span>Generate Report</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {statsData.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Revenue Chart + AI Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white">Revenue Distribution</h2>
            <select
              value={revenueFilter}
              onChange={handleChartFilterChange}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium rounded-lg px-2.5 py-1.5 outline-none text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-blue-100 transition-shadow cursor-pointer"
            >
              <option value="7days">Last 7 Days</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <div className="flex-1 w-full relative min-h-[240px] flex flex-col justify-center">
            {isChartLoading ? (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-pulse w-full">
                <div className="w-44 h-44 shrink-0 rounded-full border-[24px] border-slate-100 dark:border-slate-700"></div>
                <div className="flex-1 w-full space-y-3">
                  {[1, 2, 3, 4].map(i => <div key={i} className="h-10 bg-slate-100 dark:bg-slate-700 rounded-xl w-full"></div>)}
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 lg:gap-10 animate-in fade-in duration-500">
                {/* Donut chart — smaller on mobile */}
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 shrink-0">
                  <svg viewBox="0 0 160 160" className="w-full h-full transform -rotate-90">
                    {currentRevenueData.map((slice, idx) => {
                      const percentage = slice.value / totalRevenue;
                      const strokeLength = percentage * circumference;
                      const strokeDasharray = `${Math.max(0, strokeLength - 3)} ${circumference}`;
                      const strokeDashoffset = -(cumulativeValue / totalRevenue) * circumference;
                      cumulativeValue += slice.value;
                      return (
                        <circle
                          key={idx}
                          r={radius} cx="80" cy="80"
                          fill="transparent"
                          stroke={isDarkMode ? slice.darkColor : slice.color}
                          strokeWidth="24"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          className="transition-all duration-1000 ease-out hover:stroke-[28px] cursor-pointer origin-center"
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-slate-400 dark:text-slate-500 text-[10px] font-semibold uppercase tracking-wider mb-0.5">Total Sales</span>
                    <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">${totalRevenue.toLocaleString()}</span>
                  </div>
                </div>
                {/* Legend */}
                <div className="flex-1 w-full space-y-1.5">
                  {currentRevenueData.map((slice, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700 group cursor-pointer">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-3 h-3 rounded-full shadow-sm shrink-0" style={{ backgroundColor: isDarkMode ? slice.darkColor : slice.color }}></div>
                        <span className="font-semibold text-slate-700 dark:text-slate-300 text-xs sm:text-sm group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{slice.name}</span>
                      </div>
                      <div className="flex items-center space-x-3 sm:space-x-5">
                        <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">${slice.value.toLocaleString()}</span>
                        <span className={`text-xs font-bold w-12 text-center px-1.5 py-0.5 rounded-full ${slice.trend.startsWith('+') ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'}`}>
                          {slice.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 p-6 lg:p-8 rounded-2xl shadow-lg flex flex-col text-white relative overflow-hidden justify-between min-h-[280px]">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
          <div>
            <div className="flex items-center space-x-2 mb-5">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <h2 className="text-base font-bold">Today's Top Insight</h2>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                <h3 className="font-semibold text-sm tracking-wide">{aiInsights[0].title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-light">{aiInsights[0].description}</p>
            </div>
          </div>
          <button className="w-full mt-5 bg-white text-blue-900 font-bold py-2.5 rounded-xl text-sm hover:bg-blue-50 transition-colors shadow-md">
            Apply Recommendation
          </button>
        </div>
      </div>

      {/* Category + Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white mb-5">Revenue by Category</h2>
          <div className="space-y-4">
            {salesByCategory.map((category, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{category.name}</span>
                  <div className="text-right">
                    <span className="text-slate-900 dark:text-white font-bold mr-1.5 text-xs sm:text-sm">{category.revenue}</span>
                    <span className="text-slate-400 dark:text-slate-500 text-xs font-medium">({category.percentage}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div className={`h-2 rounded-full ${category.color} group-hover:opacity-80 transition-all duration-500`} style={{ width: `${category.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white">Trending Products</h2>
            <button className="text-blue-700 dark:text-blue-400 text-xs sm:text-sm font-semibold hover:text-blue-900 dark:hover:text-blue-300 transition-colors">View All</button>
          </div>
          <div className="space-y-3">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <Package className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">{product.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{product.category}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-slate-900 dark:text-white text-sm">{product.revenue}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{product.sales} sales</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
