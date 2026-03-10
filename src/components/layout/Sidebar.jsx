import {
  LayoutDashboard, TrendingUp, Lightbulb, Settings,
  Wallet, Megaphone, Blocks, Archive, Users, X,
} from 'lucide-react';
import SidebarItem from './SidebarItem';

const Sidebar = ({ activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen }) => (
  <>
    {/* Desktop fixed sidebar */}
    <aside className={`
      w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800
      flex flex-col fixed h-full z-30 transition-all duration-300
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      md:translate-x-0
    `}>
      {/* Logo + mobile close button */}
      <div className="p-5 flex items-center justify-between">
        <div
          onClick={() => setActiveTab('dashboard')}
          className="inline-flex items-center text-blue-800 dark:text-blue-400 font-extrabold text-2xl cursor-pointer hover:opacity-80 transition-opacity"
        >
          <span>Growthly</span>
        </div>
        {/* Close button — mobile only */}
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 flex flex-col space-y-1 overflow-y-auto custom-scrollbar">
        <SidebarItem icon={LayoutDashboard} label="Overview"            active={activeTab === 'dashboard'}    onClick={() => setActiveTab('dashboard')} />
        <SidebarItem icon={TrendingUp}     label="Sales Trends"         active={activeTab === 'sales'}        onClick={() => setActiveTab('sales')} />
        <SidebarItem icon={Wallet}         label="Financials"           active={activeTab === 'financials'}   onClick={() => setActiveTab('financials')} />
        <SidebarItem icon={Megaphone}      label="Marketing"            active={activeTab === 'marketing'}    onClick={() => setActiveTab('marketing')} />
        <SidebarItem icon={Blocks}         label="Integrations"         active={activeTab === 'integrations'} onClick={() => setActiveTab('integrations')} />
        <SidebarItem icon={Archive}        label="Products & Inventory" active={activeTab === 'products'}     onClick={() => setActiveTab('products')} />
        <SidebarItem icon={Users}          label="Customer Insights"    active={activeTab === 'customers'}    onClick={() => setActiveTab('customers')} />
        <SidebarItem icon={Lightbulb}      label="AI Recommendations"   active={activeTab === 'ai'}           onClick={() => setActiveTab('ai')} />
      </nav>

      <div className="p-3 border-t border-slate-100 dark:border-slate-800">
        <SidebarItem icon={Settings} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </div>
    </aside>
  </>
);

export default Sidebar;
