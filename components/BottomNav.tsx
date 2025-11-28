import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-slate-200 dark:border-slate-700/50 bg-white/90 dark:bg-background-dark/80 backdrop-blur-lg z-50 transition-colors duration-300">
      <div className="mx-auto flex max-w-md items-center justify-around px-4 py-3">
        <button 
          onClick={() => navigate('/dashboard')}
          className={`flex flex-col items-center gap-1 transition-colors ${isActive('/dashboard') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${isActive('/dashboard') ? 'filled' : ''}`}>home</span>
          <span className="text-xs font-bold">Home</span>
        </button>
        <button 
          onClick={() => navigate('/history')}
          className={`flex flex-col items-center gap-1 transition-colors ${isActive('/history') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${isActive('/history') ? 'filled' : ''}`}>history</span>
          <span className="text-xs font-medium">History</span>
        </button>
        <button 
          onClick={() => navigate('/sensors')}
          className={`flex flex-col items-center gap-1 transition-colors ${isActive('/sensors') ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
        >
          <span className={`material-symbols-outlined text-2xl ${isActive('/sensors') ? 'filled' : ''}`}>sensors</span>
          <span className="text-xs font-medium">Sensors</span>
        </button>
      </div>
    </div>
  );
};