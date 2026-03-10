import { useState } from 'react';
import { Search, Bell, Sun, Moon, CheckCircle2, User, Store, Lock, Menu, X } from 'lucide-react';

const Header = ({
  globalSearch, setGlobalSearch,
  isDarkMode, setIsDarkMode,
  showNotifications, setShowNotifications,
  notifications, unreadCount, markAllAsRead,
  settingsData, setActiveTab,
  isSidebarOpen, setIsSidebarOpen,
}) => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="h-16 md:h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 sticky top-0 z-20 flex items-center justify-between px-4 md:px-8 gap-3 transition-colors duration-300">

      {/* Left: Hamburger (mobile) + Search */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Hamburger — mobile only */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="md:hidden flex-shrink-0 p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop search bar */}
        <div className="hidden md:flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 w-80 lg:w-96 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900 transition-all">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
          <input
            type="text"
            placeholder="Search reports, products, or insights..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="bg-transparent border-none outline-none ml-2 w-full text-sm font-medium text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500"
          />
        </div>

        {/* Mobile logo (center when sidebar closed) */}
        <span
          onClick={() => setActiveTab('dashboard')}
          className="md:hidden text-blue-800 dark:text-blue-400 font-extrabold text-lg cursor-pointer truncate"
        >
          Growthly
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">

        {/* Mobile search toggle */}
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="md:hidden p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors"
        >
          {showSearch ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun className="w-5 h-5 md:w-6 md:h-6" /> : <Moon className="w-5 h-5 md:w-6 md:h-6" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <Bell className="w-5 h-5 md:w-6 md:h-6" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
              <div className="p-4 border-b border-slate-50 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Notifications</h3>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} className="text-xs text-blue-700 dark:text-blue-400 hover:text-blue-900 font-bold flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.length > 0 ? notifications.map((notif) => (
                  <div key={notif.id} className={`p-4 border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${!notif.read ? 'bg-blue-50/30 dark:bg-slate-700/30' : ''}`}>
                    <div className="flex justify-between items-start mb-1">
                      <p className={`text-sm ${!notif.read ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 font-medium'}`}>{notif.title}</p>
                      {!notif.read && <span className="w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-500 mt-1.5 shrink-0 ml-2"></span>}
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{notif.time}</p>
                  </div>
                )) : (
                  <div className="p-6 text-center text-slate-500 dark:text-slate-400 text-sm font-medium">No new notifications.</div>
                )}
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 text-center border-t border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors">
                <span className="text-xs font-bold text-blue-700 dark:text-blue-400">View all notifications</span>
              </div>
            </div>
          )}
        </div>

        {/* Divider — hidden on mobile */}
        <div className="hidden sm:block h-8 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>

        {/* User Avatar */}
        <div
          className="flex items-center gap-2 cursor-pointer group relative"
          onClick={() => setActiveTab('settings')}
        >
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-800 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-all text-sm">
            {settingsData.fullName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors leading-tight">{settingsData.fullName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{settingsData.role.split(' / ')[1] || 'Store Owner'}</p>
          </div>

          {/* Hover dropdown — visible on sm+ */}
          <div className="absolute top-full right-0 mt-3 w-52 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-2 translate-y-2 group-hover:translate-y-0">
            <div className="px-3 py-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Click to manage</div>
            <div className="space-y-1">
              <div className="px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-800 dark:hover:text-white rounded-lg flex items-center transition-colors">
                <User className="w-4 h-4 mr-3 text-blue-600 dark:text-blue-400"/> Personal Profile
              </div>
              <div className="px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-800 dark:hover:text-white rounded-lg flex items-center transition-colors">
                <Store className="w-4 h-4 mr-3 text-blue-600 dark:text-blue-400"/> Store Settings
              </div>
              <div className="px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-800 dark:hover:text-white rounded-lg flex items-center transition-colors">
                <Lock className="w-4 h-4 mr-3 text-blue-600 dark:text-blue-400"/> Security & Password
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile expanding search bar */}
      {showSearch && (
        <div className="md:hidden absolute top-full left-0 right-0 p-3 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-md animate-in slide-in-from-top-2 duration-200 z-10">
          <div className="flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2.5 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Search reports, products, or insights..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              autoFocus
              className="bg-transparent border-none outline-none ml-2 w-full text-sm font-medium text-slate-700 dark:text-slate-200 placeholder-slate-400"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
