
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'My Applications', icon: 'description', badge: '2 Pending', path: '#' },
    { label: 'Volunteer Activities', icon: 'volunteer_activism', path: '/volunteer' },
    { label: 'Settings', icon: 'manage_accounts', path: '/settings' },
  ];

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      navigate('/');
    }
  };

  return (
    <div className="flex-1 pb-24">
      <div className="relative pt-12 pb-20 px-4 bg-gradient-to-b from-[#f27f0d] to-[#f27f0d]/80 rounded-b-[3rem] shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="text-white flex items-center cursor-pointer p-2 active:opacity-60 transition-opacity"
            aria-label="Back"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
          </button>
          <h2 className="text-white text-lg font-bold flex-1 text-center font-display">Profile</h2>
          <button 
            className="flex items-center justify-center rounded-xl h-10 w-10 bg-white/20 text-white active:scale-95 transition-transform"
            onClick={() => navigate('/settings')}
            aria-label="Settings"
          >
            <span className="material-symbols-outlined text-[24px]">settings</span>
          </button>
        </div>
        
        <div className="flex flex-col items-center gap-4 animate-in zoom-in duration-300">
          <div className="relative">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 border-4 border-white shadow-xl" 
              style={{ backgroundImage: 'url("https://picsum.photos/seed/alex/300/300")' }}
            />
            <button 
              className="absolute bottom-0 right-0 bg-primary border-2 border-white rounded-full p-1 flex items-center justify-center shadow-md active:scale-110 transition-transform"
              onClick={() => alert('Edit profile photo')}
            >
              <span className="material-symbols-outlined text-white text-[14px]">edit</span>
            </button>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-white text-[22px] font-bold leading-tight">Alex Johnson</p>
            <div className="flex items-center gap-1 text-white/90">
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              <p className="text-sm font-normal">San Francisco, CA</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-10 mb-6 relative z-10">
        <div className="flex flex-wrap gap-3 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-700 p-4 animate-in slide-in-from-bottom-2 duration-500">
          {[
            { value: '2', label: 'Adoptions' },
            { value: '12', label: 'Favorites' },
            { value: '5', label: 'Messages' },
          ].map((stat, i, arr) => (
            <React.Fragment key={stat.label}>
              <div className="flex min-w-[80px] flex-1 flex-col gap-1 items-center text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-700/50 rounded-lg p-1 transition-colors">
                <p className="text-primary text-2xl font-bold">{stat.value}</p>
                <p className="text-[#9c7349] dark:text-gray-400 text-[10px] font-medium uppercase tracking-widest">{stat.label}</p>
              </div>
              {i < arr.length - 1 && <div className="w-px bg-gray-100 dark:bg-zinc-700 h-10 self-center"></div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="px-4 flex flex-col gap-2">
        {menuItems.map((item) => (
          <button 
            key={item.label} 
            onClick={() => item.path !== '#' ? navigate(item.path) : alert(`Opening ${item.label}`)}
            className="flex items-center gap-4 bg-white dark:bg-zinc-800 px-4 min-h-[64px] justify-between rounded-xl shadow-sm cursor-pointer border border-transparent active:border-primary/30 active:scale-[0.98] transition-all hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <p className="text-[#1c140d] dark:text-white text-base font-semibold">{item.label}</p>
            </div>
            <div className="flex items-center gap-2">
              {item.badge && <div className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{item.badge}</div>}
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </div>
          </button>
        ))}
      </div>

      <div className="p-8 pb-12 flex flex-col items-center">
        <button 
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl h-14 bg-red-50 dark:bg-red-950/20 text-red-600 font-bold text-lg active:scale-95 transition-transform hover:bg-red-100 dark:hover:bg-red-900/30"
        >
          <span className="material-symbols-outlined">logout</span>
          Logout
        </button>
        <p className="mt-4 text-gray-400 text-xs">App Version 2.4.0</p>
      </div>
    </div>
  );
};

export default Profile;
