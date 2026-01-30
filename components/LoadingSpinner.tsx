import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center p-8 text-primary">
    <span className="material-symbols-outlined animate-spin text-4xl">sync</span>
  </div>
);

export default LoadingSpinner;
