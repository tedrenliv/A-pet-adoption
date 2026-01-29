
import React, { useState } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import DiscoveryHome from './screens/DiscoveryHome';
import AdoptList from './screens/AdoptList';
import MyPets from './screens/MyPets';
import Profile from './screens/Profile';
import AdoptionForm from './screens/AdoptionForm';
import Volunteer from './screens/Volunteer';
import Settings from './screens/Settings';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isFormScreen = location.pathname === '/form';

  return (
    <div className="min-h-screen flex justify-center bg-gray-100 dark:bg-zinc-950">
      <div className="w-full max-w-[480px] bg-background-light dark:bg-background-dark min-h-screen relative flex flex-col overflow-x-hidden shadow-2xl">
        <Routes>
          <Route path="/" element={<DiscoveryHome />} />
          <Route path="/adopt" element={<AdoptList />} />
          <Route path="/my-pets" element={<MyPets />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/form" element={<AdoptionForm />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        
        {!isFormScreen && <BottomNav />}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
