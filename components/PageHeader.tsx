import React from 'react';
import { useNavigate } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  rightAction?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, rightAction }) => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center p-4 border-b border-gray-100 dark:border-zinc-800 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
      <button onClick={() => navigate(-1)} className="p-2 mr-2">
        <span className="material-symbols-outlined text-[#1c140d] dark:text-white">arrow_back_ios_new</span>
      </button>
      <h2 className="text-lg font-bold text-[#1c140d] dark:text-white flex-1">{title}</h2>
      {rightAction && <div className="ml-2">{rightAction}</div>}
    </header>
  );
};

export default PageHeader;
