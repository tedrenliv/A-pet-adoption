
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="flex-1 pb-24 bg-background-light dark:bg-background-dark">
      <header className="flex items-center p-4 border-b border-gray-100 dark:border-zinc-800 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
        <button onClick={() => navigate(-1)} className="p-2 mr-2">
          <span className="material-symbols-outlined text-[#1c140d] dark:text-white">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold text-[#1c140d] dark:text-white">Settings</h2>
      </header>

      <div className="p-4 space-y-6">
        <section>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-3">Preference</h3>
          <div className="bg-white dark:bg-zinc-800 rounded-2xl divide-y divide-gray-50 dark:divide-zinc-700 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">dark_mode</span>
                <span className="text-[#1c140d] dark:text-white font-medium">Dark Mode</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">notifications_active</span>
                <span className="text-[#1c140d] dark:text-white font-medium">Notifications</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-3">Account</h3>
          <div className="bg-white dark:bg-zinc-800 rounded-2xl divide-y divide-gray-50 dark:divide-zinc-700 overflow-hidden shadow-sm">
            <button className="w-full flex items-center justify-between p-4 active:bg-gray-50 dark:active:bg-zinc-700/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-400">mail</span>
                <span className="text-[#1c140d] dark:text-white font-medium">Change Email</span>
              </div>
              <span className="material-symbols-outlined text-gray-300">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 active:bg-gray-50 dark:active:bg-zinc-700/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-400">lock</span>
                <span className="text-[#1c140d] dark:text-white font-medium">Update Password</span>
              </div>
              <span className="material-symbols-outlined text-gray-300">chevron_right</span>
            </button>
          </div>
        </section>

        <button className="w-full text-red-500 font-bold text-sm py-4 bg-red-50 dark:bg-red-950/20 rounded-xl active:scale-95 transition-transform">
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Settings;
