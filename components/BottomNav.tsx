
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', icon: 'home', path: '/' },
    { label: 'Adopt', icon: 'search', path: '/adopt' },
    { label: 'My Pets', icon: 'pets', path: '/my-pets' },
    { label: 'Favorites', icon: 'favorite', path: '#' },
    { label: 'Profile', icon: 'person', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] h-20 bg-white/90 dark:bg-[#32251a]/90 backdrop-blur-lg border-t border-[#f4ede7] dark:border-[#3d2f23] flex items-center justify-around px-2 z-20">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        if (item.label === 'My Pets') {
             // We'll place My Pets at index 2 (center) as the main action button in some variations,
             // but here we follow the prompt's layout which varies. 
             // Let's stick to the prompt's discovery home FAB style for the center if needed.
        }
        
        return (
          <button
            key={item.label}
            onClick={() => item.path !== '#' && navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary font-bold' : 'text-[#9c7349] dark:text-[#c7a788]'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'filled-icon' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
