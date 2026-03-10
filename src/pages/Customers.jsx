import { useState } from 'react';
import { Search } from 'lucide-react';
import { Users, UserPlus, Activity, Award } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import { customerSegments, customerAcquisition, topCustomersList } from '../data/mockData';

const Customers = ({ simulateExport }) => {
  const [customerSearch, setCustomerSearch] = useState('');

  const filteredCustomers = topCustomersList.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.email.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.id.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.segment.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const segmentClass = (segment) => {
    if (segment === 'Loyalist') return 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-800';
    if (segment === 'New Customer') return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800';
    return 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800';
  };

  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Customer Insights</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Understand your audience to improve retention and lifetime value.</p>
        </div>
        <button onClick={() => simulateExport("Customer Data")}
          className="self-start sm:self-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm">
          Export Data
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Customers" value="1,248" change="+12%"   isPositive={true}  icon={Users} />
        <StatCard title="New This Month"  value="84"    change="+2.4%"  isPositive={true}  icon={UserPlus} />
        <StatCard title="Churn Rate"      value="2.1%"  change="-0.5%"  isPositive={true}  icon={Activity} />
        <StatCard title="Customer LTV"    value="$340"  change="+15%"   isPositive={true}  icon={Award} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white mb-5">Audience Segmentation</h2>
          <div className="space-y-4">
            {customerSegments.map((segment, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{segment.name}</span>
                  <span className="text-slate-600 dark:text-slate-400 font-bold">{segment.percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div className={`h-2 rounded-full ${segment.color} transition-all duration-1000`} style={{ width: `${segment.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white mb-5">Acquisition Channels</h2>
          <div className="space-y-3">
            {customerAcquisition.map((channel, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full shrink-0 ${channel.color}`}></div>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{channel.channel}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">{channel.users} users</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white w-10 text-right">{channel.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/30 dark:bg-slate-800/50">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Top Customers</h2>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search by name, ID, or email..." value={customerSearch} onChange={(e) => setCustomerSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full bg-white dark:bg-slate-900 dark:text-white shadow-sm" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400 min-w-[480px]">
            <thead className="bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Customer</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden md:table-cell">Contact</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Total Spent</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden sm:table-cell">Orders</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Segment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {filteredCustomers.length > 0 ? filteredCustomers.map((customer, idx) => (
                <tr key={idx} className="hover:bg-blue-50/30 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0">{customer.name.charAt(0)}</div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block text-xs sm:text-sm">{customer.name}</span>
                        <span className="text-xs text-slate-400 font-medium">{customer.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-4 font-medium text-xs sm:text-sm hidden md:table-cell">{customer.email}</td>
                  <td className="px-4 sm:px-6 py-4 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{customer.spent}</td>
                  <td className="px-4 sm:px-6 py-4 font-semibold text-xs sm:text-sm hidden sm:table-cell">{customer.orders}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-bold border ${segmentClass(customer.segment)}`}>{customer.segment}</span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                  <div className="flex flex-col items-center space-y-2"><Search className="w-8 h-8 text-slate-300" />
                    <p>No customers found.</p>
                    <button onClick={() => setCustomerSearch('')} className="text-blue-700 text-sm font-bold">Clear filter</button>
                  </div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;
