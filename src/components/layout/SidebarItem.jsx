const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all font-medium ${
      active
        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-blue-700 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`} />
    <span>{label}</span>
  </button>
);

export default SidebarItem;
