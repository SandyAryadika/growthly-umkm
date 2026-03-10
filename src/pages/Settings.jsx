import { useState } from 'react';
import { User, Lock, Store, Mail, Save, Camera } from 'lucide-react';

const Settings = () => {
  const [settingsData, setSettingsData] = useState({
    fullName: "Sarah Jenkins",
    email: "sarah.jenkins@example.com",
    role: "Administrator / Store Owner",
    storeName: "Organic Skincare Co.",
    supportEmail: "support@organicskincare.com",
    storeDescription: "Selling the best organic skincare products.",
    notifications: { weeklyReport: true, aiAlerts: false },
  });

  const handleInputChange = (e, field) => setSettingsData({ ...settingsData, [field]: e.target.value });
  const handleToggle = (key) => setSettingsData({ ...settingsData, notifications: { ...settingsData.notifications, [key]: !settingsData.notifications[key] } });
  const handleSave = () => alert("Settings saved successfully!");

  const SectionCard = ({ icon: Icon, title, children }) => (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center">
          <Icon className="w-5 h-5 mr-2 text-blue-700 dark:text-blue-400" /> {title}
        </h2>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );

  const InputField = ({ label, type = 'text', value, onChange, placeholder, disabled }) => (
    <div>
      <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">{label}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled}
        className={`w-full font-medium border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm outline-none transition-all
          ${disabled ? 'bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed' : 'bg-white dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900'}`} />
    </div>
  );

  return (
    <div className="space-y-5 lg:space-y-8 animate-in fade-in duration-500 max-w-4xl pb-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Account Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">Manage your profile, security, and store preferences.</p>
      </div>

      {/* Personal Profile */}
      <SectionCard icon={User} title="Personal Profile">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="relative group cursor-pointer shrink-0 self-center sm:self-start">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-800 dark:text-blue-400 font-extrabold text-2xl sm:text-3xl border-4 border-white dark:border-slate-800 shadow-md transition-transform group-hover:scale-105">
              {settingsData.fullName.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="absolute inset-0 bg-slate-900/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex-1 space-y-4 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField label="Full Name" value={settingsData.fullName} onChange={(e) => handleInputChange(e, 'fullName')} />
              <InputField label="Email Address" type="email" value={settingsData.email} onChange={(e) => handleInputChange(e, 'email')} />
            </div>
            <InputField label="Account Role" value={settingsData.role} disabled />
          </div>
        </div>
      </SectionCard>

      {/* Security */}
      <SectionCard icon={Lock} title="Account Security">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-900/20">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Two-Factor Authentication (2FA)</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5 max-w-sm">Add an extra layer of security when logging in.</p>
            </div>
            <button className="shrink-0 bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-colors">Enable 2FA</button>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Change Password</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <InputField label="Current Password" type="password" placeholder="Enter current password" />
                <button className="text-xs text-blue-700 dark:text-blue-400 hover:text-blue-900 font-bold mt-2">Forgot your password?</button>
              </div>
              <div className="space-y-4">
                <InputField label="New Password" type="password" placeholder="Create new password" />
                <InputField label="Confirm New Password" type="password" placeholder="Confirm new password" />
                <button className="w-full sm:w-auto bg-slate-900 dark:bg-slate-700 hover:bg-black text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center">
                  <Lock className="w-4 h-4 mr-2" /> Update Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Store Info */}
      <SectionCard icon={Store} title="Store Information">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField label="Store Name" value={settingsData.storeName} onChange={(e) => handleInputChange(e, 'storeName')} />
            <InputField label="Support Email" type="email" value={settingsData.supportEmail} onChange={(e) => handleInputChange(e, 'supportEmail')} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Store Description</label>
            <textarea rows="3" value={settingsData.storeDescription} onChange={(e) => handleInputChange(e, 'storeDescription')}
              className="w-full font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"></textarea>
          </div>
        </div>
      </SectionCard>

      {/* Notifications */}
      <SectionCard icon={Mail} title="Notification Preferences">
        <div className="space-y-5">
          {[
            { key: 'weeklyReport', label: 'Weekly Report', desc: "Receive a weekly summary of your store's performance via email." },
            { key: 'aiAlerts', label: 'AI Alert Notifications', desc: "Get notified when AI detects a critical trend or warning." },
          ].map(({ key, label, desc }, idx, arr) => (
            <div key={key}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 dark:text-white text-sm">{label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{desc}</p>
                </div>
                <div onClick={() => handleToggle(key)} className={`w-11 h-6 rounded-full relative cursor-pointer shrink-0 transition-colors ${settingsData.notifications[key] ? 'bg-blue-800 dark:bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm transition-all duration-300 ${settingsData.notifications[key] ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
              {idx < arr.length - 1 && <div className="w-full h-px bg-slate-100 dark:bg-slate-700 mt-5"></div>}
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Save */}
      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button onClick={handleSave}
          className="w-full sm:w-auto bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-sm font-bold transition-colors shadow-lg shadow-blue-200 dark:shadow-none flex items-center justify-center space-x-2">
          <Save className="w-4 h-4" /><span>Save All Changes</span>
        </button>
      </div>
    </div>
  );
};

export default Settings;
