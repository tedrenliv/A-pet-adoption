
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyPets: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'living' | 'adopted'>('living');

  const pets = [
    {
      name: 'Luna',
      breed: 'Golden Retriever',
      age: '3 years old',
      lastSeen: '2 hours ago',
      status: 'Health Check-up Due',
      statusColor: 'red',
      img: 'https://picsum.photos/seed/luna_m/150/150',
    },
    {
      name: 'Max',
      breed: 'Domestic Shorthair',
      age: '1 year old',
      lastSeen: '5 hours ago',
      status: 'Up to date',
      statusColor: 'green',
      img: 'https://picsum.photos/seed/max_m/150/150',
    },
  ];

  return (
    <div className="flex-1 pb-24">
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-[#f4ede7] dark:border-[#3d2e21]">
        <button 
          onClick={() => navigate('/')}
          className="text-[#1c140d] dark:text-[#f8f7f5] flex size-12 shrink-0 items-center justify-center active:opacity-60 transition-opacity"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#1c140d] dark:text-[#f8f7f5] text-lg font-bold flex-1 text-center">My Pets</h2>
        <div className="flex w-12 items-center justify-end">
          <button 
            className="text-primary active:scale-90 transition-transform"
            onClick={() => navigate('/form')}
          >
            <span className="material-symbols-outlined text-[32px]">add_circle</span>
          </button>
        </div>
      </header>

      <div className="flex px-4 py-4">
        <div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-[#f4ede7] dark:bg-[#3d2e21] p-1 shadow-inner">
          <button 
            onClick={() => setActiveTab('living')}
            className={`flex-1 h-full rounded-lg text-sm font-semibold transition-all ${activeTab === 'living' ? 'bg-white dark:bg-[#2d2218] text-primary shadow-sm' : 'text-[#9c7349] dark:text-[#cbb094]'}`}
          >
            Living with Me
          </button>
          <button 
            onClick={() => setActiveTab('adopted')}
            className={`flex-1 h-full rounded-lg text-sm font-semibold transition-all ${activeTab === 'adopted' ? 'bg-white dark:bg-[#2d2218] text-primary shadow-sm' : 'text-[#9c7349] dark:text-[#cbb094]'}`}
          >
            Adopted Out
          </button>
        </div>
      </div>

      <main className="px-4 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'living' ? (
          pets.map((pet) => (
            <div key={pet.name} className="bg-white dark:bg-[#2d2218] rounded-xl p-4 shadow-sm border border-[#f4ede7] dark:border-[#3d2e21] hover:border-primary/30 transition-colors">
              <div className="flex gap-4 items-center mb-4">
                <div 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-[70px] w-[70px] shrink-0 border-2 border-primary/20" 
                  style={{ backgroundImage: `url("${pet.img}")` }}
                />
                <div className="flex flex-1 flex-col justify-center">
                  <div className="flex items-center justify-between">
                    <p className="text-[#1c140d] dark:text-[#f8f7f5] text-lg font-bold">{pet.name}</p>
                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${pet.statusColor === 'red' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'}`}>
                      <span className={`size-2 rounded-full ${pet.statusColor === 'red' ? 'bg-red-600 dark:bg-red-400' : 'bg-green-600 dark:bg-green-400'}`}></span>
                      {pet.status}
                    </span>
                  </div>
                  <p className="text-[#9c7349] dark:text-[#cbb094] text-sm font-normal">{pet.breed} • {pet.age}</p>
                  <p className="text-[#9c7349] dark:text-[#cbb094] text-xs font-normal mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">schedule</span> Last seen: {pet.lastSeen}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Reminders', icon: 'notifications' },
                  { label: 'Gallery', icon: 'photo_library' },
                  { label: 'Records', icon: 'medical_services' },
                ].map((action) => (
                  <button 
                    key={action.label} 
                    onClick={() => alert(`${action.label} for ${pet.name}`)}
                    className="flex flex-col items-center gap-1 bg-background-light dark:bg-[#3d2e21] rounded-lg py-3 text-center active:bg-primary/10 transition-colors hover:bg-gray-50 dark:hover:bg-[#4d3a2a]"
                  >
                    <div className="rounded-full bg-primary/10 p-2 text-primary">
                      <span className="material-symbols-outlined">{action.icon}</span>
                    </div>
                    <p className="text-[#1c140d] dark:text-[#f8f7f5] text-xs font-semibold">{action.label}</p>
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
            <span className="material-symbols-outlined text-6xl mb-4">sentiment_neutral</span>
            <p className="font-medium">No pets adopted out yet.</p>
            <p className="text-xs max-w-[200px] mt-2">When you find a new home for a pet, they'll show up here!</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyPets;
