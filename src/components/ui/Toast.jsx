import { useEffect } from 'react';
import { DownloadCloud, X } from 'lucide-react';

const Toast = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-slate-900 dark:bg-slate-800 dark:border dark:border-slate-700 text-white px-4 py-3 rounded-xl shadow-lg flex items-center space-x-3">
        <DownloadCloud className="w-5 h-5 text-blue-400" />
        <p className="text-sm font-medium">{message}</p>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors ml-2">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
