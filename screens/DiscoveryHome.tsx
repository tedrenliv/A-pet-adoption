
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const DiscoveryHome: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [arrivals, setArrivals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArrivals();
  }, []);

  const fetchArrivals = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(4);

    if (error) {
      console.error('Error fetching arrivals:', error);
    } else {
      setArrivals(data || []);
    }
    setLoading(false);
  };

  return (
    <div className="flex-1 pb-24">
      <header className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
        <button
          onClick={() => navigate('/profile')}
          className="text-primary flex size-12 shrink-0 items-center justify-center hover:opacity-80 transition-opacity"
          aria-label="View Profile"
        >
          <span className="material-symbols-outlined text-[32px]">account_circle</span>
        </button>
        <h2 className="text-[#1c140d] dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center font-display">Find your new friend</h2>
        <div className="flex w-12 items-center justify-end">
          <button
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white dark:bg-[#32251a] shadow-sm hover:bg-gray-50 active:scale-95 transition-all"
            onClick={() => alert('No new notifications')}
          >
            <span className="material-symbols-outlined text-[#1c140d] dark:text-white">notifications</span>
          </button>
        </div>
      </header>

      <div className="px-4 py-3">
        <div className="flex w-full items-stretch rounded-xl h-12 shadow-sm bg-white dark:bg-[#32251a] overflow-hidden focus-within:ring-2 focus-within:ring-primary transition-all">
          <div className="text-primary flex items-center justify-center pl-4">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            className="flex-1 bg-transparent border-none focus:ring-0 text-[#1c140d] dark:text-white placeholder:text-[#9c7349] px-4 text-base font-normal"
            placeholder="Search for breeds, ages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-3 px-4 py-3 overflow-x-auto no-scrollbar">
        <button
          onClick={() => navigate('/adopt')}
          className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-primary px-4 shadow-md text-white cursor-pointer active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-[20px] filled-icon">pets</span>
          <p className="text-sm font-semibold">Dogs</p>
        </button>
      </div>

      <div className="flex items-center justify-between px-4 pb-3 pt-5">
        <h2 className="text-[#1c140d] dark:text-white text-[22px] font-bold leading-tight">New Arrivals</h2>
        <button className="text-primary text-sm font-bold hover:underline" onClick={() => navigate('/adopt')}>See all</button>
      </div>

      {loading ? (
        <div className="flex justify-center p-8 text-primary">
          <span className="material-symbols-outlined animate-spin text-4xl">sync</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 p-4">
          {arrivals.map((pet) => (
            <div key={pet.id} className="flex flex-col gap-2 group cursor-pointer" onClick={() => navigate('/adopt')}>
              <div
                className="relative bg-cover bg-center flex flex-col rounded-2xl aspect-[4/5] overflow-hidden shadow-sm active:scale-[0.98] transition-transform"
                style={{ backgroundImage: `url("${pet.image_url}")` }}
              >
                <div className="absolute top-3 right-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); }}
                    className={`size-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${pet.is_favorite ? 'bg-primary text-white' : 'bg-white/20 text-white hover:bg-white/40'}`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${pet.is_favorite ? 'filled-icon' : ''}`}>favorite</span>
                  </button>
                </div>
                <div className="mt-auto p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="flex items-center gap-1 text-white/90 text-xs font-medium">
                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                    {pet.distance}
                  </div>
                </div>
              </div>
              <div className="px-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-[#1c140d] dark:text-white">{pet.name}</h3>
                  <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-full">{pet.age}</span>
                </div>
                <p className="text-sm text-[#9c7349] dark:text-[#c7a788]">{pet.breed}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Centered FAB Overlay on Nav */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
        <button
          onClick={() => navigate('/form')}
          className="size-14 rounded-full bg-primary text-white shadow-xl shadow-primary/40 flex items-center justify-center active:scale-90 hover:scale-105 transition-transform"
          aria-label="Add new pet or application"
        >
          <span className="material-symbols-outlined text-[32px]">add</span>
        </button>
      </div>
    </div>
  );
};

export default DiscoveryHome;
