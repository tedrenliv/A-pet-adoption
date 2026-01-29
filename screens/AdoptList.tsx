
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const AdoptList: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('Nearby');
  const [showMap, setShowMap] = useState(false);
  const [dogs, setDogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDogs();
  }, []);

  const fetchDogs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('type', 'dog');

    if (error) {
      console.error('Error fetching dogs:', error);
    } else {
      setDogs(data || []);
    }
    setLoading(false);
  };

  const filterChips = ['Nearby', 'Young', 'House-trained'];

  return (
    <div className="flex-1 pb-32">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/80 dark:bg-background-dark/80 px-4 py-4 backdrop-blur-md">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Back"
        >
          <span className="material-symbols-outlined text-[#1c140d] dark:text-[#fcfaf8]">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold flex-1 text-center font-display">Adoptable Dogs</h1>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary active:scale-95 transition-transform"
          onClick={() => alert('Filter settings')}
        >
          <span className="material-symbols-outlined">tune</span>
        </button>
      </header>

      <div className="flex gap-3 px-4 py-2 overflow-x-auto no-scrollbar">
        {filterChips.map(chip => (
          <button
            key={chip}
            onClick={() => setFilter(chip)}
            className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 transition-all shadow-sm ${filter === chip
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-[#1c140d] dark:text-[#fcfaf8]'
              }`}
          >
            <span className="text-sm font-semibold">{chip}</span>
            <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
          </button>
        ))}
      </div>

      <main className="flex flex-col px-4 py-4 gap-4">
        {loading ? (
          <div className="flex justify-center p-8 text-primary">
            <span className="material-symbols-outlined animate-spin text-4xl">sync</span>
          </div>
        ) : showMap ? (
          <div className="h-[400px] w-full bg-gray-200 dark:bg-zinc-800 rounded-2xl flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
            <span className="material-symbols-outlined text-primary text-6xl mb-4">map</span>
            <p className="font-bold text-[#1c140d] dark:text-white">Interactive Map View</p>
            <p className="text-sm text-gray-500">Explore pets available for adoption in your neighborhood.</p>
          </div>
        ) : (
          dogs.map((dog) => (
            <div
              key={dog.id}
              className="flex gap-4 rounded-xl bg-white dark:bg-zinc-900 p-3 shadow-sm border border-gray-50 dark:border-zinc-800 cursor-pointer active:scale-[0.98] hover:shadow-md transition-all group"
              onClick={() => navigate('/form')}
            >
              <div className="relative shrink-0 overflow-hidden rounded-lg">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-[100px] group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url("${dog.image_url}")` }}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between py-0.5">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-primary text-lg font-bold font-display">{dog.name}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); }}
                      className="p-1"
                    >
                      <span className={`material-symbols-outlined text-xl transition-colors ${dog.is_favorite ? 'text-red-500 filled-icon' : 'text-gray-400 hover:text-red-500'}`}>favorite</span>
                    </button>
                  </div>
                  <p className="text-gray-500 dark:text-zinc-400 text-[10px] font-medium uppercase tracking-wider mt-0.5">{dog.breed} • {dog.age}</p>
                  <p className="text-[#1c140d] dark:text-[#fcfaf8] text-sm font-normal leading-snug mt-1.5 line-clamp-2 italic">{dog.description}</p>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="material-symbols-outlined text-primary text-[16px]">location_on</span>
                  <p className="text-gray-500 dark:text-zinc-400 text-xs font-medium">{dog.distance}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => setShowMap(!showMap)}
          className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-white shadow-lg shadow-primary/30 transition-transform active:scale-95 hover:bg-[#c4ad82]"
        >
          <span className="material-symbols-outlined text-xl">{showMap ? 'list' : 'map'}</span>
          <span className="text-sm font-bold">{showMap ? 'Show List' : 'Show Map'}</span>
        </button>
      </div>
    </div>
  );
};

export default AdoptList;
