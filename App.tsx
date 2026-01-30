
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import LoadingSpinner from './components/LoadingSpinner';

const DiscoveryHome = lazy(() => import('./screens/DiscoveryHome'));
const AdoptList = lazy(() => import('./screens/AdoptList'));
const MyPets = lazy(() => import('./screens/MyPets'));
const Profile = lazy(() => import('./screens/Profile'));
const AdoptionForm = lazy(() => import('./screens/AdoptionForm'));
const Volunteer = lazy(() => import('./screens/Volunteer'));
const Settings = lazy(() => import('./screens/Settings'));

const AppContent: React.FC = () => {
  const location = useLocation();
  const isFormScreen = location.pathname === '/form';

  return (
    <div className="min-h-screen flex justify-center bg-gray-100 dark:bg-zinc-950">
      <div className="w-full max-w-[480px] bg-background-light dark:bg-background-dark min-h-screen relative flex flex-col overflow-x-hidden shadow-2xl">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<DiscoveryHome />} />
            <Route path="/adopt" element={<AdoptList />} />
            <Route path="/my-pets" element={<MyPets />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/form" element={<AdoptionForm />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>

        {!isFormScreen && <BottomNav />}
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <HashRouter>
    <AppContent />
  </HashRouter>
);

export default App;
