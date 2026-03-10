import { useState } from 'react';

// Layout
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

// UI
import Toast from './components/ui/Toast';

// Pages
import Dashboard from './pages/Dashboard';
import Sales from './pages/Sales';
import Financials from './pages/Financials';
import Marketing from './pages/Marketing';
import Integrations from './pages/Integrations';
import Products from './pages/Products';
import Customers from './pages/Customers';
import AIInsights from './pages/AIInsights';
import Settings from './pages/Settings';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New order #ORD-005 received', time: '5m ago', read: false },
    { id: 2, title: 'Inventory low on Eco-Friendly Water Bottle', time: '1h ago', read: false },
    { id: 3, title: 'Weekly AI report is ready to view', time: '2h ago', read: false },
  ]);

  const [settingsData] = useState({
    fullName: "Sarah Jenkins",
    email: "sarah.jenkins@example.com",
    role: "Administrator / Store Owner",
  });

  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const markAllAsRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })));

  const simulateExport = (reportName) => {
    setToastMessage(`Exporting ${reportName}... Download will start shortly.`);
    setIsToastVisible(true);
  };

  const handleSetActiveTab = (tab) => {
    setActiveTab(tab);
    setIsSidebarOpen(false); // close mobile sidebar on nav
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':    return <Dashboard isDarkMode={isDarkMode} simulateExport={simulateExport} />;
      case 'sales':        return <Sales simulateExport={simulateExport} />;
      case 'financials':   return <Financials isDarkMode={isDarkMode} simulateExport={simulateExport} />;
      case 'marketing':    return <Marketing />;
      case 'integrations': return <Integrations />;
      case 'products':     return <Products />;
      case 'customers':    return <Customers simulateExport={simulateExport} />;
      case 'ai':           return <AIInsights />;
      case 'settings':     return <Settings />;
      default:             return <Dashboard isDarkMode={isDarkMode} simulateExport={simulateExport} />;
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">

        {/* Mobile sidebar backdrop */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-900/50 z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleSetActiveTab}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <main className="flex-1 md:ml-64 flex flex-col min-h-screen transition-colors duration-300">
          <Header
            globalSearch={globalSearch}
            setGlobalSearch={setGlobalSearch}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            showNotifications={showNotifications}
            setShowNotifications={setShowNotifications}
            notifications={notifications}
            unreadCount={unreadCount}
            markAllAsRead={markAllAsRead}
            settingsData={settingsData}
            setActiveTab={handleSetActiveTab}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />

          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {renderPage()}
          </div>
        </main>

        <Toast
          message={toastMessage}
          isVisible={isToastVisible}
          onClose={() => setIsToastVisible(false)}
        />
      </div>
    </div>
  );
}
